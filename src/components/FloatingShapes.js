// Four large, glassy floating shapes that each cycle through cube → sphere → ring.
// Offset timing so the hero always shows a mix of the three forms.

export const FloatingShapes = () => {
    return (
        <div className="floating-shapes" aria-hidden="true">
            <div className="shape shape--one"><ShapeMorph variant="a" /></div>
            <div className="shape shape--two"><ShapeMorph variant="b" /></div>
            <div className="shape shape--three"><ShapeMorph variant="c" /></div>
            <div className="shape shape--four"><ShapeMorph variant="d" /></div>
        </div>
    );
};

const ShapeMorph = ({ variant = "a" }) => {
    const uid = `g-${variant}`;
    return (
        <svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg">
            <defs>
                {/* Sphere — rich radial with highlight and shadow */}
                <radialGradient id={`${uid}-sphere`} cx="35%" cy="30%" r="75%">
                    <stop offset="0%" stopColor="#ffd6e0" stopOpacity="0.95" />
                    <stop offset="25%" stopColor="#E94560" stopOpacity="0.9" />
                    <stop offset="65%" stopColor="#AA367C" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#1a0a2e" stopOpacity="0.8" />
                </radialGradient>
                <radialGradient id={`${uid}-sphere-shine`} cx="30%" cy="22%" r="20%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </radialGradient>
                <radialGradient id={`${uid}-sphere-rim`} cx="70%" cy="80%" r="70%">
                    <stop offset="60%" stopColor="#647DEE" stopOpacity="0" />
                    <stop offset="100%" stopColor="#647DEE" stopOpacity="0.5" />
                </radialGradient>

                {/* Cube face gradients */}
                <linearGradient id={`${uid}-face-top`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FFA07A" />
                    <stop offset="100%" stopColor="#E94560" />
                </linearGradient>
                <linearGradient id={`${uid}-face-left`} x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#AA367C" />
                    <stop offset="100%" stopColor="#4A2FBD" />
                </linearGradient>
                <linearGradient id={`${uid}-face-right`} x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#4A2FBD" />
                    <stop offset="100%" stopColor="#1a0a2e" />
                </linearGradient>

                {/* Ring gradient */}
                <linearGradient id={`${uid}-ring`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#E94560" />
                    <stop offset="50%" stopColor="#AA367C" />
                    <stop offset="100%" stopColor="#647DEE" />
                </linearGradient>
                <filter id={`${uid}-glow`} x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>

            {/* ===== SPHERE ===== */}
            <g className="morph morph--sphere" style={{ transformOrigin: '120px 120px' }}>
                <circle cx="120" cy="120" r="85" fill={`url(#${uid}-sphere)`} />
                <circle cx="120" cy="120" r="85" fill={`url(#${uid}-sphere-rim)`} />
                <ellipse cx="96" cy="88" rx="30" ry="18" fill={`url(#${uid}-sphere-shine)`} transform="rotate(-25 96 88)" />
                {/* subtle outer glow ring */}
                <circle cx="120" cy="120" r="86" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
            </g>

            {/* ===== CUBE (isometric with depth) ===== */}
            <g className="morph morph--cube" style={{ transformOrigin: '120px 120px' }}>
                {/* Back edges (ghost) */}
                <polygon points="120,36 198,78 120,120 42,78" fill={`url(#${uid}-face-top)`} opacity="0.95" />
                <polygon points="42,78 120,120 120,208 42,166" fill={`url(#${uid}-face-left)`} opacity="0.9" />
                <polygon points="198,78 120,120 120,208 198,166" fill={`url(#${uid}-face-right)`} opacity="0.9" />
                {/* Top face highlight */}
                <polygon points="120,36 198,78 120,120 42,78" fill="url(#g-a-sphere-shine)" opacity="0.4" />
                {/* Edge strokes */}
                <polyline points="120,36 198,78 120,120 42,78 120,36" stroke="rgba(255,255,255,0.3)" strokeWidth="1" fill="none" />
                <line x1="120" y1="120" x2="120" y2="208" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
                <line x1="42" y1="78" x2="42" y2="166" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
                <line x1="198" y1="78" x2="198" y2="166" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
            </g>

            {/* ===== RING / TORUS ===== */}
            <g className="morph morph--ring" style={{ transformOrigin: '120px 120px' }}>
                {/* Back half of torus */}
                <ellipse cx="120" cy="120" rx="80" ry="34" fill="none" stroke="url(#g-a-face-right)" strokeWidth="22" opacity="0.6" />
                {/* Front half brighter */}
                <path
                    d="M 40 120 A 80 34 0 0 0 200 120"
                    fill="none"
                    stroke={`url(#${uid}-ring)`}
                    strokeWidth="22"
                    strokeLinecap="round"
                />
                {/* Inner highlight */}
                <path
                    d="M 50 118 A 70 24 0 0 0 190 118"
                    fill="none"
                    stroke="rgba(255,255,255,0.4)"
                    strokeWidth="4"
                    strokeLinecap="round"
                />
                {/* Outer rim glow */}
                <ellipse cx="120" cy="120" rx="90" ry="40" fill="none" stroke="rgba(233,69,96,0.3)" strokeWidth="1" />
            </g>
        </svg>
    );
};