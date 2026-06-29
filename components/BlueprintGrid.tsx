'use client';

export default function BlueprintGrid() {
    return (
        <>
            {/* Graph paper grid */}
            <div
                aria-hidden
                style={{
                    position: 'fixed',
                    inset: 0,
                    pointerEvents: 'none',
                    backgroundImage: `
            linear-gradient(var(--paper-line) 1px, transparent 1px),
            linear-gradient(90deg, var(--paper-line) 1px, transparent 1px),
            linear-gradient(var(--paper-line-strong) 1px, transparent 1px),
            linear-gradient(90deg, var(--paper-line-strong) 1px, transparent 1px)
          `,
                    backgroundSize: '24px 24px, 24px 24px, 120px 120px, 120px 120px',
                    backgroundPosition: '-1px -1px, -1px -1px, -1px -1px, -1px -1px',
                    zIndex: 0,
                }}
            />

            {/* Paper grain texture */}
            <div
                aria-hidden
                style={{
                    position: 'fixed',
                    inset: 0,
                    pointerEvents: 'none',
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.6'/%3E%3C/svg%3E")`,
                    opacity: 0.04,
                    mixBlendMode: 'multiply',
                    zIndex: 0,
                }}
            />

            {/* Edge crosshairs — fixed registration marks at the four corners */}
            <div aria-hidden style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
                {[
                    { top: 24, left: 24 },
                    { top: 24, right: 24 },
                    { bottom: 24, left: 24 },
                    { bottom: 24, right: 24 },
                ].map((pos, i) => (
                    <svg
                        key={i}
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        style={{ position: 'absolute', opacity: 0.35, ...pos }}
                    >
                        <circle cx="8" cy="8" r="5.5" fill="none" stroke="var(--ink)" strokeWidth="0.6" />
                        <line x1="8" y1="0" x2="8" y2="16" stroke="var(--ink)" strokeWidth="0.6" />
                        <line x1="0" y1="8" x2="16" y2="8" stroke="var(--ink)" strokeWidth="0.6" />
                    </svg>
                ))}
            </div>
        </>
    );
}
