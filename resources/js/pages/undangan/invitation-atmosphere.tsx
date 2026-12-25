import type { CSSProperties } from 'react';

export function LavenderPetals({ className = '' }: { className?: string }) {
    return (
        <div className={`lavender-petals ${className}`} aria-hidden="true">
            {Array.from({ length: 10 }, (_, index) => (
                <span
                    key={index}
                    className={`lavender-petal lavender-petal--${index % 3}`}
                    data-loop
                    style={
                        {
                            '--petal-left': `${6 + ((index * 29) % 88)}%`,
                            '--petal-delay': `${-index * 2.9}s`,
                            '--petal-duration': `${14 + (index % 4) * 3}s`,
                            '--petal-drift': `${index % 2 === 0 ? 48 : -54}px`,
                            '--petal-size': `${7 + (index % 3) * 4}px`,
                        } as CSSProperties
                    }
                />
            ))}
        </div>
    );
}

/**
 * Delicate engraved Javanese melati & antique-bronze floral corner spray in pure SVG.
 */
export function FloralCornerSpray({
    side = 'right',
    tone = 'mauve',
    className = '',
}: {
    side?: 'left' | 'right';
    tone?: 'mauve' | 'ivory';
    className?: string;
}) {
    const stem = tone === 'ivory' ? '#f2e4d3' : '#966b42';
    const petalFill = tone === 'ivory' ? 'rgba(255,255,255,0.2)' : '#faf0e3';
    const leafFill = tone === 'ivory' ? 'rgba(255,255,255,0.1)' : '#eadbc9';

    return (
        <div
            className={`floral-spray floral-spray--${side} floral-spray--${tone} ${className}`}
            data-ambient
            aria-hidden="true"
        >
            <svg viewBox="0 0 120 170" fill="none" data-loop>
                <path
                    d="M108 8 C84 36 66 70 52 112 C46 130 40 148 34 164"
                    stroke={stem}
                    strokeWidth="1.4"
                    strokeLinecap="round"
                />
                <path
                    d="M78 48 C56 44 40 32 32 18 C48 20 66 30 78 48 Z"
                    fill={leafFill}
                    stroke={stem}
                    strokeWidth="1.1"
                />
                <path
                    d="M66 78 C86 72 104 78 114 90 C96 92 78 88 66 78 Z"
                    fill={leafFill}
                    stroke={stem}
                    strokeWidth="1.1"
                />
                <path
                    d="M52 108 C32 104 18 94 12 80 C28 82 44 92 52 108 Z"
                    fill={leafFill}
                    stroke={stem}
                    strokeWidth="1.1"
                />
                <g transform="translate(64 46)">
                    <ellipse
                        cx="0"
                        cy="-11"
                        rx="6"
                        ry="10"
                        fill={petalFill}
                        stroke={stem}
                        strokeWidth="1"
                    />
                    <ellipse
                        cx="10"
                        cy="-3"
                        rx="10"
                        ry="6"
                        fill={petalFill}
                        stroke={stem}
                        strokeWidth="1"
                    />
                    <ellipse
                        cx="6"
                        cy="9"
                        rx="6"
                        ry="10"
                        transform="rotate(-35 6 9)"
                        fill={petalFill}
                        stroke={stem}
                        strokeWidth="1"
                    />
                    <ellipse
                        cx="-6"
                        cy="9"
                        rx="6"
                        ry="10"
                        transform="rotate(35 -6 9)"
                        fill={petalFill}
                        stroke={stem}
                        strokeWidth="1"
                    />
                    <ellipse
                        cx="-10"
                        cy="-3"
                        rx="10"
                        ry="6"
                        fill={petalFill}
                        stroke={stem}
                        strokeWidth="1"
                    />
                    <circle cx="0" cy="0" r="3.4" fill="#b8894c" />
                </g>
                <g transform="translate(46 116) scale(0.7)">
                    <ellipse
                        cx="0"
                        cy="-10"
                        rx="6"
                        ry="10"
                        fill={petalFill}
                        stroke={stem}
                        strokeWidth="1.1"
                    />
                    <ellipse
                        cx="9"
                        cy="2"
                        rx="9"
                        ry="6"
                        fill={petalFill}
                        stroke={stem}
                        strokeWidth="1.1"
                    />
                    <ellipse
                        cx="-9"
                        cy="2"
                        rx="9"
                        ry="6"
                        fill={petalFill}
                        stroke={stem}
                        strokeWidth="1.1"
                    />
                    <circle cx="0" cy="1" r="3" fill="#6f1622" />
                </g>
            </svg>
        </div>
    );
}
