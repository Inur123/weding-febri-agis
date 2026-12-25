let dismissed = false;
const listeners = new Set<() => void>();
const retainedImages = new Map<string, HTMLImageElement>();

function preloadSingleImage(src: string): Promise<void> {
    if (!src) {
        return Promise.resolve();
    }

    const existing = retainedImages.get(src);
    if (existing && existing.complete && existing.naturalWidth > 0) {
        return typeof existing.decode === 'function'
            ? existing.decode().then(
                  () => undefined,
                  () => undefined,
              )
            : Promise.resolve();
    }

    return new Promise((resolve) => {
        const img = existing ?? new Image();
        img.decoding = 'sync';
        retainedImages.set(src, img);

        const settle = () => {
            if (typeof img.decode === 'function' && img.naturalWidth > 0) {
                void img.decode().then(
                    () => resolve(),
                    () => resolve(),
                );
                return;
            }
            resolve();
        };

        if (img.complete && img.src === src) {
            settle();
            return;
        }

        const onDone = () => {
            img.removeEventListener('load', onDone);
            img.removeEventListener('error', onDone);
            settle();
        };

        img.addEventListener('load', onDone, { once: true });
        img.addEventListener('error', onDone, { once: true });

        if (!existing) {
            img.src = src;
        }

        if (img.complete) {
            onDone();
        }
    });
}

/**
 * Preload & decode every invitation image during the initial boot loader so
 * opening the invitation, scrolling sections, or opening the gallery lightbox
 * renders immediately without additional image fetches or visual pop-in.
 */
export function preloadInvitationImages(
    urls: readonly string[],
    timeoutMs = 10000,
): Promise<void> {
    const uniqueUrls = Array.from(new Set(urls.filter(Boolean)));
    if (uniqueUrls.length === 0) {
        return Promise.resolve();
    }

    return Promise.race([
        Promise.all(uniqueUrls.map(preloadSingleImage)).then(() => undefined),
        new Promise<void>((resolve) => {
            window.setTimeout(resolve, timeoutMs);
        }),
    ]);
}

export function dismissInvitationLoader(): void {
    const loader = document.getElementById('invitation-boot-loader');
    if (loader && !loader.classList.contains('is-hiding')) {
        loader.classList.add('is-hiding');
        window.setTimeout(() => loader.remove(), 300);
    }

    if (!dismissed) {
        dismissed = true;
        listeners.forEach((listener) => listener());
        listeners.clear();
    }
}

export function onInvitationLoaderDismissed(listener: () => void): () => void {
    if (dismissed || !document.getElementById('invitation-boot-loader')) {
        listener();
        return () => {};
    }

    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
}
