import { useId, type ReactNode } from 'react';

type HeritageTone = 'mauve' | 'plum' | 'ivory';

const gununganPalette: Record<
    HeritageTone,
    {
        back: string;
        bodyTop: string;
        bodyBottom: string;
        stroke: string;
        inner: string;
        gold: string;
        jewelLight: string;
        jewelMid: string;
        jewelDark: string;
    }
> = {
    mauve: {
        back: '#e2ccb4',
        bodyTop: '#fffdf9',
        bodyBottom: '#f2e4d3',
        stroke: '#6f1622',
        inner: '#8d643d',
        gold: '#b8894c',
        jewelLight: '#fff8e7',
        jewelMid: '#c99c62',
        jewelDark: '#560f19',
    },
    plum: {
        back: '#3b0910',
        bodyTop: '#fffdf9',
        bodyBottom: '#ebd9c3',
        stroke: '#faf2e6',
        inner: '#6f1622',
        gold: '#dfb87c',
        jewelLight: '#fffaf0',
        jewelMid: '#d4ab70',
        jewelDark: '#4b0c15',
    },
    ivory: {
        back: '#ebd9c6',
        bodyTop: '#ffffff',
        bodyBottom: '#f6ece0',
        stroke: '#8a5d37',
        inner: '#a3754a',
        gold: '#b8894c',
        jewelLight: '#fff8e7',
        jewelMid: '#d5ae76',
        jewelDark: '#5f3b1d',
    },
};

const GUNUNGAN_PATH =
    'M40 4 C48 21 67 43 68 65 C68.5 76 62 82 58 85 H63 V91 H67 V96 H13 V91 H17 V85 H22 C18 82 11.5 76 12 65 C13 43 32 21 40 4 Z';

/**
 * Original classic carved oval mirror medallion crafted in antique Javanese
 * brass-gold and royal velvet maroon — matching the couple's studio portraits.
 */
export function HeritageOvalMirror({
    children,
    className = '',
    size = 'lg',
    mode = 'text',
}: {
    children: ReactNode;
    className?: string;
    size?: 'sm' | 'md' | 'lg';
    mode?: 'text' | 'portrait';
}) {
    const id = useId();
    const outerGrad = `${id}-outer`;
    const innerGrad = `${id}-inner`;
    const goldGrad = `${id}-gold`;

    return (
        <div
            className={`oval-mirror oval-mirror--${size} oval-mirror--${mode} ${className}`}
            data-ambient
        >
            <svg
                className="oval-mirror__frame"
                viewBox="0 0 340 450"
                fill="none"
                aria-hidden="true"
            >
                <defs>
                    <linearGradient
                        id={outerGrad}
                        x1="40"
                        y1="20"
                        x2="300"
                        y2="430"
                        gradientUnits="userSpaceOnUse"
                    >
                        <stop offset="0%" stopColor="#d7b37c" />
                        <stop offset="48%" stopColor="#9d6d3b" />
                        <stop offset="100%" stopColor="#6f1622" />
                    </linearGradient>
                    <radialGradient id={innerGrad} cx="50%" cy="44%" r="58%">
                        <stop
                            offset="0%"
                            stopColor="#fffefb"
                            stopOpacity="0.96"
                        />
                        <stop
                            offset="72%"
                            stopColor="#fbf6ee"
                            stopOpacity="0.92"
                        />
                        <stop
                            offset="100%"
                            stopColor="#f2e6d8"
                            stopOpacity="0.9"
                        />
                    </radialGradient>
                    <linearGradient
                        id={goldGrad}
                        x1="60"
                        y1="40"
                        x2="280"
                        y2="410"
                        gradientUnits="userSpaceOnUse"
                    >
                        <stop offset="0%" stopColor="#e5c58e" />
                        <stop offset="50%" stopColor="#b38244" />
                        <stop offset="100%" stopColor="#dfc08a" />
                    </linearGradient>
                </defs>

                {mode === 'text' && (
                    <ellipse
                        cx="170"
                        cy="225"
                        rx="132"
                        ry="184"
                        fill={`url(#${innerGrad})`}
                    />
                )}

                {/* Outer sculpted Keraton gold & maroon ring */}
                <ellipse
                    cx="170"
                    cy="225"
                    rx="145"
                    ry="197"
                    stroke={`url(#${outerGrad})`}
                    strokeWidth="2.5"
                    strokeOpacity="0.92"
                />
                <ellipse
                    cx="170"
                    cy="225"
                    rx="137"
                    ry="189"
                    stroke={`url(#${goldGrad})`}
                    strokeWidth="5.5"
                    strokeOpacity="0.28"
                />
                <ellipse
                    cx="170"
                    cy="225"
                    rx="131"
                    ry="183"
                    stroke={`url(#${goldGrad})`}
                    strokeWidth="1.5"
                    strokeDasharray={mode === 'portrait' ? undefined : '3 4'}
                    strokeOpacity="0.95"
                />
                <ellipse
                    cx="170"
                    cy="225"
                    rx="124"
                    ry="176"
                    stroke="#6f1622"
                    strokeWidth="1"
                    strokeOpacity="0.45"
                />

                {/* Top crown filigree */}
                <g
                    stroke={`url(#${outerGrad})`}
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path
                        d="M170 8 C176 16 181 22 170 30 C159 22 164 16 170 8 Z"
                        fill="#f4e6d2"
                    />
                    <path d="M170 28 C154 20 140 22 128 32 C121 38 113 36 112 29" />
                    <path d="M170 28 C186 20 200 22 212 32 C219 38 227 36 228 29" />
                    <path
                        d="M150 24 C143 17 132 16 125 22"
                        strokeOpacity="0.7"
                    />
                    <path
                        d="M190 24 C197 17 208 16 215 22"
                        strokeOpacity="0.7"
                    />
                </g>
                <circle cx="170" cy="20" r="3.4" fill="#6f1622" />
                <circle cx="144" cy="27" r="2" fill={`url(#${goldGrad})`} />
                <circle cx="196" cy="27" r="2" fill={`url(#${goldGrad})`} />

                {/* Bottom lotus & ukel pendant filigree */}
                <g
                    stroke={`url(#${outerGrad})`}
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path
                        d="M170 442 C176 434 181 428 170 420 C159 428 164 434 170 442 Z"
                        fill="#f4e6d2"
                    />
                    <path d="M170 422 C154 430 140 428 128 418 C121 412 113 414 112 421" />
                    <path d="M170 422 C186 430 200 428 212 418 C219 412 227 414 228 421" />
                    <path
                        d="M150 426 C143 433 132 434 125 428"
                        strokeOpacity="0.7"
                    />
                    <path
                        d="M190 426 C197 433 208 434 215 428"
                        strokeOpacity="0.7"
                    />
                </g>
                <circle cx="170" cy="430" r="3.4" fill="#6f1622" />

                {/* Side jasmine scroll accents */}
                <g
                    stroke="#a07443"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    opacity="0.85"
                >
                    <path d="M24 225 C14 212 15 196 27 186" />
                    <path d="M24 225 C14 238 15 254 27 264" />
                    <circle cx="18" cy="225" r="3" fill="#f4e6d2" />
                    <path d="M316 225 C326 212 325 196 313 186" />
                    <path d="M316 225 C326 238 325 254 313 264" />
                    <circle cx="322" cy="225" r="3" fill="#f4e6d2" />
                </g>
            </svg>
            <div className="oval-mirror__inner">{children}</div>
        </div>
    );
}

/**
 * Original East Javanese Gunungan ornament in royal maroon, cream & antique brass-gold.
 */
export function JavaneseGunungan({
    tone = 'mauve',
    size = 56,
    className = '',
}: {
    tone?: HeritageTone;
    size?: number;
    className?: string;
}) {
    const id = useId();
    const bodyGradId = `${id}-body`;
    const jewelGradId = `${id}-jewel`;
    const colors = gununganPalette[tone];
    const width = Math.round(size * (80 / 104));

    return (
        <span
            className={`heritage-gunungan heritage-gunungan--${tone} ${className}`}
            style={{ width, height: size }}
            data-ambient
            aria-hidden="true"
        >
            <span className="heritage-gunungan__stage" data-loop>
                <svg
                    className="heritage-gunungan__layer heritage-gunungan__layer--back"
                    viewBox="0 0 80 104"
                    fill="none"
                >
                    <path d={GUNUNGAN_PATH} fill={colors.back} />
                </svg>

                <svg
                    className="heritage-gunungan__layer heritage-gunungan__layer--main"
                    viewBox="0 0 80 104"
                    fill="none"
                >
                    <defs>
                        <linearGradient
                            id={bodyGradId}
                            x1="18"
                            y1="8"
                            x2="64"
                            y2="96"
                            gradientUnits="userSpaceOnUse"
                        >
                            <stop offset="0%" stopColor={colors.bodyTop} />
                            <stop offset="100%" stopColor={colors.bodyBottom} />
                        </linearGradient>
                    </defs>
                    <path
                        d={GUNUNGAN_PATH}
                        fill={`url(#${bodyGradId})`}
                        stroke={colors.stroke}
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M40 12.5 C45.5 26 61 44.5 61.8 64 C62 72.5 57.5 77.5 53.5 80.5 H26.5 C22.5 77.5 18 72.5 18.2 64 C19 44.5 34.5 26 40 12.5 Z"
                        stroke={colors.inner}
                        strokeWidth="1"
                        strokeOpacity="0.65"
                    />
                    <g
                        stroke={colors.inner}
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M40 80 V27" />
                        <path d="M40 43 C34 41.5 29.5 37 29.5 33 C29.5 30.5 32 30 33.5 32" />
                        <path d="M40 43 C46 41.5 50.5 37 50.5 33 C50.5 30.5 48 30 46.5 32" />
                        <path d="M40 57 C31.5 55.5 23.5 49.5 23.5 43.5 C23.5 40 27 39.5 28.8 42" />
                        <path d="M40 57 C48.5 55.5 56.5 49.5 56.5 43.5 C56.5 40 53 39.5 51.2 42" />
                        <path d="M40 71 C31.5 70 23.5 65 23.5 59.5 C23.5 56.5 26.5 56 28.5 58" />
                        <path d="M40 71 C48.5 70 56.5 65 56.5 59.5 C56.5 56.5 53.5 56 51.5 58" />
                        <path d="M31 85 V79 C31 75.5 35 73.5 40 73.5 C45 73.5 49 75.5 49 79 V85" />
                    </g>
                    <line
                        x1="21"
                        y1="90.5"
                        x2="59"
                        y2="90.5"
                        stroke={colors.inner}
                        strokeWidth="1"
                        strokeOpacity="0.55"
                    />
                    <circle
                        cx="28"
                        cy="66.5"
                        r="1.4"
                        fill={colors.gold}
                        opacity="0.95"
                    />
                    <circle
                        cx="52"
                        cy="66.5"
                        r="1.4"
                        fill={colors.gold}
                        opacity="0.95"
                    />
                </svg>

                <svg
                    className="heritage-gunungan__layer heritage-gunungan__layer--front"
                    viewBox="0 0 80 104"
                    fill="none"
                >
                    <defs>
                        <radialGradient
                            id={jewelGradId}
                            cx="35%"
                            cy="30%"
                            r="70%"
                        >
                            <stop offset="0%" stopColor={colors.jewelLight} />
                            <stop offset="52%" stopColor={colors.jewelMid} />
                            <stop offset="100%" stopColor={colors.jewelDark} />
                        </radialGradient>
                    </defs>
                    <path
                        d="M40 16.5 C43.2 21 43.2 26 40 29.5 C36.8 26 36.8 21 40 16.5 Z"
                        fill={`url(#${jewelGradId})`}
                    />
                    <circle
                        cx="40"
                        cy="57"
                        r="5"
                        fill={`url(#${jewelGradId})`}
                        stroke={colors.bodyTop}
                        strokeWidth="1.1"
                    />
                    <circle cx="40" cy="57" r="1.7" fill={colors.jewelLight} />
                </svg>
            </span>
        </span>
    );
}

/**
 * Original Javanese Heritage Crest: central stylized lotus & gunungan silhouette
 * flanked by delicate symmetrical Javanese ukel scrolls in warm teak-gold & maroon.
 */
export function JavaneseHeritageCrest({
    className = '',
    tone = 'mauve',
}: {
    className?: string;
    tone?: 'mauve' | 'ivory';
}) {
    const stroke = tone === 'ivory' ? '#f8eedf' : '#7b2a34';
    const softFill = tone === 'ivory' ? 'rgba(255,255,255,0.16)' : '#f2e5d4';
    const gold = tone === 'ivory' ? '#e7c68e' : '#b8894c';

    return (
        <div
            className={`heritage-crest heritage-crest--${tone} ${className}`}
            aria-hidden="true"
        >
            <svg viewBox="0 0 320 74" fill="none">
                <path
                    d="M124 44 C104 44 92 26 70 28 C54 29.5 46 42 54 50 C60 56 71 54 72 46 C73 40 66 37 62 40"
                    stroke={stroke}
                    strokeWidth="1.5"
                    strokeLinecap="round"
                />
                <path
                    d="M116 52 C92 58 62 60 32 52 C22 49 14 43 10 38"
                    stroke={stroke}
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeOpacity="0.65"
                />
                <path
                    d="M96 34 C90 22 76 16 64 20"
                    stroke={stroke}
                    strokeWidth="1.15"
                    strokeLinecap="round"
                    strokeOpacity="0.7"
                />
                <path
                    d="M42 46 C36 37 36 28 42 22 C48 28 48 37 42 46 Z"
                    fill={softFill}
                    stroke={stroke}
                    strokeWidth="1.15"
                />
                <path
                    d="M42 46 C30 43 24 36 24 29 C32 30 39 36 42 46 Z"
                    fill={softFill}
                    stroke={stroke}
                    strokeWidth="1.1"
                />
                <circle cx="42" cy="48" r="2.2" fill={gold} />

                <g transform="translate(320 0) scale(-1 1)">
                    <path
                        d="M124 44 C104 44 92 26 70 28 C54 29.5 46 42 54 50 C60 56 71 54 72 46 C73 40 66 37 62 40"
                        stroke={stroke}
                        strokeWidth="1.5"
                        strokeLinecap="round"
                    />
                    <path
                        d="M116 52 C92 58 62 60 32 52 C22 49 14 43 10 38"
                        stroke={stroke}
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeOpacity="0.65"
                    />
                    <path
                        d="M96 34 C90 22 76 16 64 20"
                        stroke={stroke}
                        strokeWidth="1.15"
                        strokeLinecap="round"
                        strokeOpacity="0.7"
                    />
                    <path
                        d="M42 46 C36 37 36 28 42 22 C48 28 48 37 42 46 Z"
                        fill={softFill}
                        stroke={stroke}
                        strokeWidth="1.15"
                    />
                    <path
                        d="M42 46 C30 43 24 36 24 29 C32 30 39 36 42 46 Z"
                        fill={softFill}
                        stroke={stroke}
                        strokeWidth="1.1"
                    />
                    <circle cx="42" cy="48" r="2.2" fill={gold} />
                </g>

                <path
                    d="M160 8 C166 20 179 34 180 48 C180 55 175 59 171 61 H149 C145 59 140 55 140 48 C141 34 154 20 160 8 Z"
                    fill={softFill}
                    stroke={stroke}
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                />
                <path
                    d="M160 18 V57 M160 33 C155 31 151 28 151 25 M160 33 C165 31 169 28 169 25 M160 45 C153 43 147 39 147 35 M160 45 C167 43 173 39 173 35"
                    stroke={stroke}
                    strokeWidth="1.1"
                    strokeLinecap="round"
                />
                <path
                    d="M144 65 H176"
                    stroke={stroke}
                    strokeWidth="1.35"
                    strokeLinecap="round"
                />
                <circle cx="160" cy="44" r="3" fill={gold} />
                <circle cx="130" cy="46" r="2" fill={gold} opacity="0.9" />
                <circle cx="190" cy="46" r="2" fill={gold} opacity="0.9" />
            </svg>
        </div>
    );
}

export function JavaneseBatikBand({
    tone = 'mauve',
    className = '',
}: {
    tone?: 'mauve' | 'plum';
    className?: string;
}) {
    return (
        <div
            className={`batik-band batik-band--${tone} ${className}`}
            aria-hidden="true"
        />
    );
}

export function TruntumRosette({
    tone = 'mauve',
    size = 'md',
    ambient = true,
}: {
    tone?: 'mauve' | 'ivory';
    size?: 'sm' | 'md';
    ambient?: boolean;
}) {
    return (
        <span
            className={`truntum-rosette truntum-rosette--${tone} truntum-rosette--${size}`}
            data-ambient={ambient ? '' : undefined}
            aria-hidden="true"
        >
            <span className="truntum-rosette__body" data-loop>
                {[0, 90, 180, 270].map((angle) => (
                    <i
                        key={`petal-${angle}`}
                        className="truntum-petal"
                        style={{ transform: `rotate(${angle}deg)` }}
                    />
                ))}
                {[45, 135, 225, 315].map((angle) => (
                    <i
                        key={`bud-${angle}`}
                        className="truntum-bud"
                        style={{ transform: `rotate(${angle}deg)` }}
                    />
                ))}
                <b className="truntum-core" />
            </span>
        </span>
    );
}

export function MelatiDivider({
    tone = 'mauve',
    className = '',
    ambient = true,
}: {
    tone?: 'mauve' | 'ivory';
    className?: string;
    ambient?: boolean;
}) {
    return (
        <div
            className={`melati-divider melati-divider--${tone} ${className}`}
            aria-hidden="true"
        >
            <svg
                className="melati-divider__ukel"
                viewBox="0 0 88 22"
                fill="none"
            >
                <path
                    d="M2 11 H54 C60 11 64 5 70 5 C74 5 76.5 7.8 75.5 11.2 C74.7 14 71.5 15 69.5 13 C68 11.5 68.8 9.2 70.8 9.2"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                />
                <path
                    d="M36 11 C42 11 45 16.5 51 16.5 C54.5 16.5 56.5 14.2 55.5 11.8"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    opacity="0.72"
                />
                <circle cx="82" cy="11" r="2" fill="currentColor" />
            </svg>
            <TruntumRosette tone={tone} size="md" ambient={ambient} />
            <svg
                className="melati-divider__ukel melati-divider__ukel--right"
                viewBox="0 0 88 22"
                fill="none"
            >
                <path
                    d="M2 11 H54 C60 11 64 5 70 5 C74 5 76.5 7.8 75.5 11.2 C74.7 14 71.5 15 69.5 13 C68 11.5 68.8 9.2 70.8 9.2"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                />
                <path
                    d="M36 11 C42 11 45 16.5 51 16.5 C54.5 16.5 56.5 14.2 55.5 11.8"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    opacity="0.72"
                />
                <circle cx="82" cy="11" r="2" fill="currentColor" />
            </svg>
        </div>
    );
}

export function HeritageCorner({
    position,
    tone = 'mauve',
}: {
    position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
    tone?: 'mauve' | 'ivory';
}) {
    const stroke = tone === 'ivory' ? '#f3e5d2' : '#7b212d';
    const fill = tone === 'ivory' ? 'rgba(255,255,255,0.14)' : '#f2e5d4';
    const dot = '#b8894c';

    return (
        <span
            className={`heritage-corner heritage-corner--${position} heritage-corner--${tone}`}
            aria-hidden="true"
        >
            <svg viewBox="0 0 72 72" fill="none">
                <path
                    d="M6 66 V24 C6 12 12 6 24 6 H66"
                    stroke={stroke}
                    strokeWidth="1.6"
                    strokeLinecap="round"
                />
                <path
                    d="M14 52 C14 34 18 22 28 16 C35 12 45 12 52 14 C40 16 32 22 26 28 C21 34 18 42 14 52 Z"
                    fill={fill}
                    stroke={stroke}
                    strokeWidth="1.25"
                    strokeLinejoin="round"
                />
                <path
                    d="M22 40 C26 32 32 26 40 22"
                    stroke={stroke}
                    strokeWidth="1.15"
                    strokeLinecap="round"
                />
                <circle
                    cx="14"
                    cy="14"
                    r="3.2"
                    fill={dot}
                    stroke={stroke}
                    strokeWidth="1"
                />
                <circle cx="31" cy="12" r="1.5" fill={stroke} opacity="0.6" />
                <circle cx="12" cy="31" r="1.5" fill={stroke} opacity="0.6" />
            </svg>
        </span>
    );
}
