/**
 * Reusable decorative cosmic elements inspired by Reference Image 1 & 2:
 * - Luminous 3D glass-like spheres (violet, cyan, pink)
 * - Thin curved SVG orbital paths
 * - Translucent faceted crystal prism
 * - Ambient radial glows
 */

export function CosmicSphere({
  variant = 'violet',
  sizeClass = 'h-24 w-24',
  className = '',
  float = 'default',
}) {
  const variantClasses = {
    violet: 'cosmic-sphere-violet',
    cyan: 'cosmic-sphere-cyan',
    pink: 'cosmic-sphere-pink',
  }

  const floatClasses = {
    default: 'animate-cosmic-float',
    delayed: 'animate-cosmic-float-delayed',
    slow: 'animate-cosmic-float-slow',
    none: '',
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none rounded-full ${sizeClass} ${variantClasses[variant] ?? variantClasses.violet} ${floatClasses[float] ?? ''} ${className}`}
    />
  )
}

export function OrbitalCluster({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative flex items-center justify-center ${className}`}
    >
      {/* Outer orbital ring SVG */}
      <svg
        viewBox="0 0 420 260"
        fill="none"
        className="h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="orbitGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#67E8F9" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#C4B5FD" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#F0ABFC" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="orbitGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#67E8F9" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        <ellipse
          cx="210"
          cy="130"
          rx="185"
          ry="72"
          transform="rotate(-16 210 130)"
          stroke="url(#orbitGrad1)"
          strokeWidth="1.2"
        />
        <ellipse
          cx="210"
          cy="130"
          rx="145"
          ry="52"
          transform="rotate(14 210 130)"
          stroke="url(#orbitGrad2)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle cx="52" cy="176" r="3" fill="#67E8F9" opacity="0.85" />
        <circle cx="368" cy="88" r="2.5" fill="#F0ABFC" opacity="0.85" />
      </svg>
    </div>
  )
}

export function CosmicCrystal({ className = '' }) {
  return (
    <svg
      viewBox="0 0 120 140"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <defs>
        <linearGradient id="crystalFaceA" x1="20" y1="10" x2="90" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#67E8F9" stopOpacity="0.85" />
          <stop offset="55%" stopColor="#8B5CF6" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#F0ABFC" stopOpacity="0.8" />
        </linearGradient>
        <linearGradient id="crystalFaceB" x1="60" y1="10" x2="100" y2="110" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5F3FF" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#6366F1" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      <polygon
        points="60,8 98,42 86,116 60,132 34,116 22,42"
        fill="url(#crystalFaceA)"
        stroke="rgba(245,243,255,0.45)"
        strokeWidth="1.2"
      />
      <polygon
        points="60,8 98,42 60,72 22,42"
        fill="url(#crystalFaceB)"
        opacity="0.75"
      />
      <line x1="60" y1="8" x2="60" y2="132" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
      <line x1="22" y1="42" x2="98" y2="42" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
    </svg>
  )
}

export function CosmicPortalRing({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative rounded-full ${className}`}
      style={{
        background:
          'conic-gradient(from 210deg, rgba(103,232,249,0.7), rgba(139,92,246,0.25), rgba(240,171,252,0.75), rgba(103,232,249,0.7))',
        padding: '10px',
        boxShadow:
          '0 0 45px rgba(103, 232, 249, 0.25), 0 0 70px rgba(139, 92, 246, 0.25)',
      }}
    >
      <div className="h-full w-full rounded-full bg-[#080714]/95 shadow-inner" />
    </div>
  )
}
