import { ArrowUpRight, MailOpen } from 'lucide-react';
import {
    useEffect,
    useRef,
    type CSSProperties,
    type PointerEvent,
} from 'react';
import { ProtectedText } from '@/components/protected-text';
import { allInvitationImageUrls, invitation } from './invitation-data';
import {
    dismissInvitationLoader,
    preloadInvitationImages,
} from './invitation-loader';
import { LavenderPetals } from './invitation-atmosphere';
import {
    HeritageCorner,
    HeritageOvalMirror,
    JavaneseGunungan,
    JavaneseHeritageCrest,
    MelatiDivider,
} from './invitation-javanese';
import { waitForInvitationAudioReady } from './use-invitation-music';
import type { useInvitation } from './use-invitation';

export function HeritageScenicPanel({
    className = '',
    priority = false,
    centerContent = 'monogram',
}: {
    className?: string;
    priority?: boolean;
    centerContent?: 'portrait' | 'monogram';
}) {
    const depthRef = useRef<HTMLDivElement>(null);
    const bgImgRef = useRef<HTMLImageElement>(null);
    const portraitImgRef = useRef<HTMLImageElement>(null);
    const tiltFrameRef = useRef(0);
    const pointerRef = useRef<{ x: number; y: number } | null>(null);

    useEffect(() => {
        if (!priority) return;

        let cancelled = false;
        let raf1 = 0;
        let raf2 = 0;
        let fontTimer = 0;
        const cleanups: Array<() => void> = [];

        const criticalImages = [
            bgImgRef.current,
            centerContent === 'portrait' ? portraitImgRef.current : null,
        ].filter((img): img is HTMLImageElement => img !== null);

        const waitForImage = (img: HTMLImageElement): Promise<void> =>
            new Promise((resolve) => {
                const decodeAndResolve = () => {
                    if (
                        typeof img.decode === 'function' &&
                        img.naturalWidth > 0
                    ) {
                        void img.decode().then(
                            () => resolve(),
                            () => resolve(),
                        );
                        return;
                    }
                    resolve();
                };

                if (img.complete) {
                    decodeAndResolve();
                    return;
                }

                const onSettled = () => {
                    img.removeEventListener('load', onSettled);
                    img.removeEventListener('error', onSettled);
                    decodeAndResolve();
                };

                img.addEventListener('load', onSettled, { once: true });
                img.addEventListener('error', onSettled, { once: true });
                cleanups.push(() => {
                    img.removeEventListener('load', onSettled);
                    img.removeEventListener('error', onSettled);
                });
            });

        const waitForImages = Promise.all([
            ...criticalImages.map(waitForImage),
            preloadInvitationImages(allInvitationImageUrls),
        ]);

        const waitForAudio = Promise.resolve().then(() =>
            waitForInvitationAudioReady(2000),
        );

        const waitForFonts =
            'fonts' in document && document.fonts?.ready
                ? Promise.race([
                      document.fonts.ready.catch(() => undefined),
                      new Promise<void>((resolve) => {
                          fontTimer = window.setTimeout(resolve, 2500);
                      }),
                  ])
                : Promise.resolve();

        void Promise.all([waitForImages, waitForFonts, waitForAudio]).then(
            () => {
                if (cancelled) return;
                raf1 = window.requestAnimationFrame(() => {
                    raf2 = window.requestAnimationFrame(() => {
                        if (!cancelled) {
                            dismissInvitationLoader();
                        }
                    });
                });
            },
        );

        return () => {
            cancelled = true;
            cleanups.forEach((cleanup) => cleanup());
            if (fontTimer) window.clearTimeout(fontTimer);
            if (raf1) window.cancelAnimationFrame(raf1);
            if (raf2) window.cancelAnimationFrame(raf2);
        };
    }, [priority, centerContent]);

    useEffect(
        () => () => {
            if (tiltFrameRef.current) {
                window.cancelAnimationFrame(tiltFrameRef.current);
            }
        },
        [],
    );

    const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
        if (
            event.pointerType !== 'mouse' ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
            return;
        }
        const target = event.currentTarget;
        pointerRef.current = { x: event.clientX, y: event.clientY };
        if (tiltFrameRef.current) return;
        tiltFrameRef.current = window.requestAnimationFrame(() => {
            tiltFrameRef.current = 0;
            const point = pointerRef.current;
            const depth = depthRef.current;
            if (!point || !depth) return;
            const bounds = target.getBoundingClientRect();
            if (!bounds.width || !bounds.height) return;
            depth.style.setProperty(
                '--rotate-y',
                `${((point.x - bounds.left) / bounds.width - 0.5) * 4.5}deg`,
            );
            depth.style.setProperty(
                '--rotate-x',
                `${-((point.y - bounds.top) / bounds.height - 0.5) * 3.5}deg`,
            );
        });
    };

    const handlePointerLeave = () => {
        if (tiltFrameRef.current) {
            window.cancelAnimationFrame(tiltFrameRef.current);
            tiltFrameRef.current = 0;
        }
        pointerRef.current = null;
        depthRef.current?.style.setProperty('--rotate-y', '0deg');
        depthRef.current?.style.setProperty('--rotate-x', '0deg');
    };

    return (
        <div
            className={`heritage-scene heritage-scene--${centerContent} ${className}`}
            data-ambient
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
        >
            <div className="heritage-scene__depth" ref={depthRef}>
                <img
                    ref={bgImgRef}
                    data-cover-critical={priority ? '' : undefined}
                    className="heritage-scene__bg"
                    data-loop
                    src={invitation.scenicArtwork}
                    alt="Ilustrasi taman melati, pegunungan berkabut, dan pendopo Jawa bernuansa krem hangat dan maroon"
                    width="832"
                    height="1248"
                    decoding={priority ? 'sync' : 'async'}
                    fetchPriority={priority ? 'high' : 'auto'}
                    loading="eager"
                />
                <div className="heritage-scene__mist" aria-hidden="true" />
                <div className="heritage-scene__center">
                    <div className="heritage-scene__float" data-loop>
                        {centerContent === 'portrait' ? (
                            <HeritageOvalMirror size="lg" mode="portrait">
                                <div className="oval-portrait-mask">
                                    <img
                                        ref={portraitImgRef}
                                        data-cover-critical={
                                            priority ? '' : undefined
                                        }
                                        src={invitation.coupleHeroPhoto.src}
                                        alt={invitation.coupleHeroPhoto.alt}
                                        width={invitation.coupleHeroPhoto.width}
                                        height={
                                            invitation.coupleHeroPhoto.height
                                        }
                                        decoding={priority ? 'sync' : 'async'}
                                        fetchPriority={
                                            priority ? 'high' : 'auto'
                                        }
                                        loading="eager"
                                    />
                                </div>
                            </HeritageOvalMirror>
                        ) : (
                            <HeritageOvalMirror size="md" mode="text">
                                <p className="mirror-eyebrow">The Wedding Of</p>
                                <p className="mirror-names">
                                    <ProtectedText>
                                        {invitation.coupleDisplay.firstShort}
                                    </ProtectedText>
                                    <span className="mirror-amp">&amp;</span>
                                    <ProtectedText>
                                        {invitation.coupleDisplay.secondShort}
                                    </ProtectedText>
                                </p>
                                <p className="mirror-date">
                                    {invitation.date.fullLabel}
                                </p>
                            </HeritageOvalMirror>
                        )}
                    </div>
                    <JavaneseHeritageCrest className="heritage-scene__crest" />
                </div>
                <LavenderPetals />
            </div>
        </div>
    );
}

/**
 * Full-screen 3D Royal Keraton Grand Opening Ceremony:
 * Twin carved velvet-maroon & antique-gold Javanese doors swing wide in 3D
 * after the golden Gunungan & F&A wax crest glows and unseals, accompanied
 * by a celebratory burst of melati, gold, and maroon petals into the hero.
 */
function KeratonOpeningCeremony({ onFinish }: { onFinish: () => void }) {
    return (
        <div
            className="keraton-ceremony"
            aria-hidden="true"
            onAnimationEnd={(event) => {
                if (
                    event.target === event.currentTarget &&
                    event.animationName === 'keraton-ceremony-end'
                ) {
                    onFinish();
                }
            }}
        >
            {/* Glowing warm Javanese horizon visible behind the parting doors */}
            <div className="keraton-ceremony__world">
                <img
                    src={invitation.scenicArtwork}
                    alt=""
                    width="832"
                    height="1248"
                />
                <div className="keraton-ceremony__sunburst" />
                <div className="keraton-ceremony__reveal-copy">
                    <p className="ceremony-eyebrow">The Wedding Of</p>
                    <p className="ceremony-names">
                        {invitation.coupleDisplay.firstShort}
                        <span>&amp;</span>
                        {invitation.coupleDisplay.secondShort}
                    </p>
                    <p className="ceremony-date">
                        {invitation.date.compactLabel}
                    </p>
                </div>
            </div>

            {/* 3D Twin Carved Keraton Maroon & Antique-Gold Doors */}
            <div className="keraton-doors">
                <div className="keraton-door keraton-door--left">
                    <div className="keraton-door__panel">
                        <span className="keraton-door__letter">
                            {invitation.monogram.first}
                        </span>
                    </div>
                </div>
                <div className="keraton-door keraton-door--right">
                    <div className="keraton-door__panel">
                        <span className="keraton-door__letter">
                            {invitation.monogram.second}
                        </span>
                    </div>
                </div>

                {/* Central Golden Gunungan & Monogram Seal */}
                <div className="keraton-seal">
                    <span className="keraton-seal__halo keraton-seal__halo--one" />
                    <span className="keraton-seal__halo keraton-seal__halo--two" />
                    <div className="keraton-seal__badge">
                        <JavaneseGunungan
                            tone="plum"
                            size={44}
                            className="keraton-seal__gunungan"
                        />
                        <span className="keraton-seal__mono">
                            {invitation.monogram.first}
                            <em>&amp;</em>
                            {invitation.monogram.second}
                        </span>
                    </div>
                </div>
            </div>

            {/* Celebratory petal & gold shimmer burst as the doors swing open */}
            <div className="ceremony-petals">
                {Array.from({ length: 14 }, (_, index) => {
                    const angle = (index / 14) * Math.PI * 2;
                    const distX = Math.round(
                        Math.cos(angle) * (160 + (index % 3) * 85),
                    );
                    const distY = Math.round(
                        Math.sin(angle) * (140 + (index % 4) * 70),
                    );
                    return (
                        <span
                            key={index}
                            className={`ceremony-petal ceremony-petal--${index % 3}`}
                            style={
                                {
                                    '--burst-x': `${distX}px`,
                                    '--burst-y': `${distY}px`,
                                    '--burst-rot': `${(index % 2 === 0 ? 1 : -1) * (150 + index * 18)}deg`,
                                    '--burst-delay': `${0.58 + (index % 5) * 0.06}s`,
                                    '--burst-size': `${9 + (index % 3) * 4}px`,
                                } as CSSProperties
                            }
                        />
                    );
                })}
            </div>

            <div className="keraton-ceremony__bloom" />
        </div>
    );
}

export function InvitationCover({
    guestName,
    model,
}: {
    guestName: string;
    model: ReturnType<typeof useInvitation>;
}) {
    return (
        <section
            id="cover"
            className={`heritage-cover heritage-cover--${model.coverPhase}`}
            aria-label="Sampul undangan"
        >
            <div className="cover-visual">
                <HeritageScenicPanel priority centerContent="portrait" />
                <span className="art-caption">
                    THE WEDDING OF {invitation.monogram.first} &amp;{' '}
                    {invitation.monogram.second} · {invitation.date.year}
                </span>
            </div>

            <div className="cover-editorial">
                <HeritageCorner position="top-left" tone="mauve" />
                <HeritageCorner position="top-right" tone="mauve" />
                <HeritageCorner position="bottom-left" tone="mauve" />
                <HeritageCorner position="bottom-right" tone="mauve" />

                <div className="cover-monogram" aria-hidden="true">
                    <span>{invitation.monogram.first}</span>
                    <em>&amp;</em>
                    <span>{invitation.monogram.second}</span>
                </div>

                <div className="cover-mobile-portrait">
                    <HeritageOvalMirror size="sm" mode="portrait">
                        <div className="oval-portrait-mask">
                            <img
                                src={invitation.coupleHeroPhoto.src}
                                alt={invitation.coupleHeroPhoto.alt}
                                width={invitation.coupleHeroPhoto.width}
                                height={invitation.coupleHeroPhoto.height}
                                loading="eager"
                                decoding="sync"
                            />
                        </div>
                    </HeritageOvalMirror>
                </div>

                <p className="eyebrow">The Wedding Of</p>

                <h1 className="cover-script-title">
                    <ProtectedText>
                        {invitation.coupleDisplay.firstShort}
                    </ProtectedText>
                    <span className="script-amp">&amp;</span>
                    <ProtectedText>
                        {invitation.coupleDisplay.secondShort}
                    </ProtectedText>
                </h1>

                <p className="cover-date-line">{invitation.date.fullLabel}</p>

                <MelatiDivider
                    tone="mauve"
                    className="cover-divider"
                    ambient={false}
                />

                <div className="guest-card">
                    <p className="guest-card__salutation">
                        Kepada Yth. Bapak/Ibu/Saudara/i
                    </p>
                    <strong className="guest-card__name" translate="no">
                        {guestName}
                    </strong>
                    <p className="guest-card__note">
                        Tanpa mengurangi rasa hormat, kami mengundang Anda untuk
                        hadir dan memberikan doa restu pada hari bahagia kami.
                    </p>
                </div>

                {model.coverPhase === 'closed' ? (
                    <button
                        type="button"
                        className="heritage-button heritage-button--sheen"
                        onClick={model.openInvitation}
                    >
                        <MailOpen size={17} />
                        <span>Buka Undangan</span>
                        <ArrowUpRight size={16} />
                    </button>
                ) : (
                    <span className="cover-opening-label" role="status">
                        Membuka undangan…
                    </span>
                )}

                <p className="cover-footnote">
                    Mohon maaf apabila ada kesalahan penulisan nama atau gelar.
                </p>
            </div>

            {model.coverPhase === 'exiting' && (
                <>
                    <KeratonOpeningCeremony onFinish={model.finishOpening} />
                    <button
                        type="button"
                        className="opening-skip"
                        onClick={model.finishOpening}
                    >
                        Lewati animasi <ArrowUpRight size={15} />
                    </button>
                </>
            )}
        </section>
    );
}
