export default function Logo({ size = 'md', showText = true }) {
  const sizes = {
    sm: { icon: 32, text: 'text-lg' },
    md: { icon: 40, text: 'text-xl' },
    lg: { icon: 64, text: 'text-3xl' },
    xl: { icon: 96, text: 'text-4xl' },
  };

  const s = sizes[size] || sizes.md;

  return (
    <div className="flex items-center space-x-3">
      {/* Icône Losange / Diamant */}
      <svg
        width={s.icon}
        height={s.icon}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="logoGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5b7fa6" />
            <stop offset="50%" stopColor="#4a9a8a" />
            <stop offset="100%" stopColor="#2eb89a" />
          </linearGradient>
          <linearGradient id="logoGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2eb89a" />
            <stop offset="50%" stopColor="#4a9a8a" />
            <stop offset="100%" stopColor="#5b7fa6" />
          </linearGradient>
        </defs>

        {/* Losange extérieur */}
        <path
          d="M50 5 L85 50 L50 95 L15 50 Z"
          fill="url(#logoGrad1)"
          opacity="0.9"
        />

        {/* Chevron gauche */}
        <path
          d="M30 50 L50 25 L50 40 L38 50 L50 60 L50 75 Z"
          fill="white"
          opacity="0.95"
        />

        {/* Chevron droit */}
        <path
          d="M70 50 L50 25 L50 40 L62 50 L50 60 L50 75 Z"
          fill="white"
          opacity="0.7"
        />

        {/* Point central accent rouge */}
        <circle cx="50" cy="50" r="4" fill="#ef4444" />
      </svg>

      {/* Texte */}
      {showText && (
        <div className="flex flex-col leading-tight">
          <span
            className={`font-bold ${s.text} tracking-tight`}
            style={{ color: '#2eb89a' }}
          >
            Abba Bodian
          </span>
          {size !== 'sm' && (
            <span className="text-xs text-gray-400 font-light tracking-wider">
              Blog Personnel
            </span>
          )}
        </div>
      )}
    </div>
  );
}