import { useCallback, useEffect, useRef, useState } from 'react';
import invitationMusicSource from '../../../audio/sarining-kartika.mp3';

export const MUSIC_PROGRESS_RADIUS = 22.5;
export const MUSIC_PROGRESS_CIRCUMFERENCE = 2 * Math.PI * MUSIC_PROGRESS_RADIUS;

let activeAudio: HTMLAudioElement | null = null;
let audioReady = false;
const audioReadyListeners = new Set<() => void>();

function markAudioReady(): void {
    if (audioReady) {
        return;
    }
    audioReady = true;
    audioReadyListeners.forEach((listener) => listener());
    audioReadyListeners.clear();
}

export function waitForInvitationAudioReady(timeoutMs = 2000): Promise<void> {
    if (audioReady || !activeAudio || activeAudio.readyState >= 2) {
        return Promise.resolve();
    }

    return new Promise((resolve) => {
        const done = () => {
            window.clearTimeout(timer);
            audioReadyListeners.delete(done);
            resolve();
        };

        const timer = window.setTimeout(done, timeoutMs);
        audioReadyListeners.add(done);
    });
}

export function useInvitationMusic() {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const ringRef = useRef<SVGCircleElement | null>(null);
    const startingRef = useRef(false);
    const userPausedRef = useRef(false);
    const [playing, setPlaying] = useState(false);
    const [starting, setStarting] = useState(false);
    const [error, setError] = useState('');

    const syncProgress = useCallback(() => {
        const ring = ringRef.current;
        if (!ring) {
            return;
        }

        const audio = audioRef.current;
        const duration = audio?.duration ?? 0;
        const currentTime = audio?.currentTime ?? 0;
        const ratio =
            Number.isFinite(duration) && duration > 0
                ? Math.min(Math.max(currentTime / duration, 0), 1)
                : 0;
        const offset = MUSIC_PROGRESS_CIRCUMFERENCE * (1 - ratio);

        ring.style.strokeDashoffset = offset.toFixed(2);
        ring.style.opacity = ratio > 0.001 ? '1' : '0';
    }, []);

    const setProgressRing = useCallback(
        (node: SVGCircleElement | null) => {
            ringRef.current = node;
            if (node) {
                syncProgress();
            }
        },
        [syncProgress],
    );

    const stop = useCallback(
        (options?: { userInitiated?: boolean }) => {
            if (options?.userInitiated) {
                userPausedRef.current = true;
            }
            const audio = audioRef.current;
            if (audio) {
                audio.pause();
            }
            startingRef.current = false;
            setPlaying(false);
            setStarting(false);
            syncProgress();
        },
        [syncProgress],
    );

    const start = useCallback(
        async (options?: { silent?: boolean; force?: boolean }) => {
            const audio = audioRef.current;
            if (!audio || startingRef.current || !audio.paused) {
                return;
            }
            if (!options?.force && userPausedRef.current) {
                return;
            }

            if (options?.force) {
                userPausedRef.current = false;
            }

            startingRef.current = true;
            setStarting(true);
            setError('');

            try {
                const playResult = audio.play();
                if (playResult !== undefined) {
                    await playResult;
                }
                setPlaying(true);
            } catch {
                audio.pause();
                setPlaying(false);
                if (!options?.silent) {
                    setError(
                        'Musik belum dapat diputar. Ketuk tombol musik untuk mencoba lagi.',
                    );
                }
            } finally {
                startingRef.current = false;
                setStarting(false);
            }
        },
        [],
    );

    useEffect(() => {
        const audio = new Audio(invitationMusicSource);
        audio.loop = true;
        audio.preload = 'auto';
        audio.volume = 0.6;

        let unlockAttached = false;

        const detachUnlockListeners = () => {
            if (!unlockAttached) {
                return;
            }
            unlockAttached = false;
            window.removeEventListener('pointerdown', handleFirstGesture, true);
            window.removeEventListener('touchend', handleFirstGesture, true);
            window.removeEventListener('click', handleFirstGesture, true);
            window.removeEventListener('keydown', handleFirstGesture, true);
        };

        const handleFirstGesture = (event: Event) => {
            if (userPausedRef.current || !audio.paused) {
                detachUnlockListeners();
                return;
            }
            // Pada layar sentuh (iOS Safari / browser WhatsApp), pointerdown
            // belum dihitung sebagai aktivasi media; biarkan touchend/click
            // yang memicu audio.play() agar tidak bentrok dengan startingRef.
            if (
                event.type === 'pointerdown' &&
                'pointerType' in event &&
                (event as PointerEvent).pointerType === 'touch'
            ) {
                return;
            }
            const target = event.target;
            if (
                target instanceof Element &&
                target.closest('.music-control') !== null
            ) {
                return;
            }
            void start({ silent: true });
        };

        const attachUnlockListeners = () => {
            if (unlockAttached) {
                return;
            }
            unlockAttached = true;
            window.addEventListener('pointerdown', handleFirstGesture, {
                capture: true,
                passive: true,
            });
            window.addEventListener('touchend', handleFirstGesture, {
                capture: true,
                passive: true,
            });
            window.addEventListener('click', handleFirstGesture, {
                capture: true,
                passive: true,
            });
            window.addEventListener('keydown', handleFirstGesture, {
                capture: true,
                passive: true,
            });
        };

        const handlePlay = () => {
            detachUnlockListeners();
            setPlaying(true);
            setError('');
            syncProgress();
        };
        const handlePause = () => {
            setPlaying(false);
            syncProgress();
        };

        const handleAudioReady = () => {
            markAudioReady();
            syncProgress();
        };

        audio.addEventListener('play', handlePlay);
        audio.addEventListener('pause', handlePause);
        audio.addEventListener('timeupdate', syncProgress);
        audio.addEventListener('loadedmetadata', syncProgress);
        audio.addEventListener('loadeddata', handleAudioReady);
        audio.addEventListener('canplay', handleAudioReady);
        audio.addEventListener('error', handleAudioReady);
        audio.addEventListener('durationchange', syncProgress);
        audio.addEventListener('seeked', syncProgress);
        audioRef.current = audio;
        activeAudio = audio;
        audioReady = audio.readyState >= 2;
        if (audioReady) {
            markAudioReady();
        }

        const onVisibilityChange = () => {
            if (document.hidden) {
                stop();
            }
        };

        const onPageHide = () => {
            stop();
        };

        document.addEventListener('visibilitychange', onVisibilityChange);
        window.addEventListener('pagehide', onPageHide);

        // Pasang listener interaksi pertama sejak awal agar sentuhan cepat tidak
        // terlewat; handlePlay otomatis melepas listener saat audio mulai jalan.
        attachUnlockListeners();

        // Mulai lagu langsung sejak halaman sampul; jika browser memblokir
        // autoplay bersuara sebelum interaksi pertama, sentuhan/klik pertama di
        // mana saja (termasuk di iOS Safari & browser WhatsApp) langsung memutar.
        void start({ silent: true });

        return () => {
            detachUnlockListeners();
            document.removeEventListener(
                'visibilitychange',
                onVisibilityChange,
            );
            window.removeEventListener('pagehide', onPageHide);
            audio.removeEventListener('play', handlePlay);
            audio.removeEventListener('pause', handlePause);
            audio.removeEventListener('timeupdate', syncProgress);
            audio.removeEventListener('loadedmetadata', syncProgress);
            audio.removeEventListener('loadeddata', handleAudioReady);
            audio.removeEventListener('canplay', handleAudioReady);
            audio.removeEventListener('error', handleAudioReady);
            audio.removeEventListener('durationchange', syncProgress);
            audio.removeEventListener('seeked', syncProgress);
            audio.pause();
            audio.removeAttribute('src');
            audio.load();
            audioRef.current = null;
            if (activeAudio === audio) {
                activeAudio = null;
                audioReady = false;
            }
        };
    }, [start, stop, syncProgress]);

    useEffect(() => {
        syncProgress();
        if (!playing) {
            return;
        }

        const interval = window.setInterval(syncProgress, 100);

        return () => {
            window.clearInterval(interval);
        };
    }, [playing, syncProgress]);

    return {
        playing,
        starting,
        error,
        start,
        stop,
        setProgressRing,
        toggle: () => {
            if (playing) {
                stop({ userInitiated: true });
            } else {
                void start({ force: true });
            }
        },
    };
}
