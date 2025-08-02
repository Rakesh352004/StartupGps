export default function TechBackground() {
  return (
    <div className="fixed inset-0 z-0">
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="bg-gradient" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stopColor="hsl(240, 49%, 9%)" />
            <stop offset="50%" stopColor="hsl(248, 39%, 15%)" />
            <stop offset="100%" stopColor="hsl(240, 49%, 9%)" />
          </radialGradient>
          
          <radialGradient id="glow1" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(139, 92, 246, 0.4)" />
            <stop offset="70%" stopColor="rgba(139, 92, 246, 0.1)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
          
          <radialGradient id="glow2" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="rgba(59, 130, 246, 0.3)" />
            <stop offset="70%" stopColor="rgba(59, 130, 246, 0.1)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
          
          <radialGradient id="glow3" cx="50%" cy="50%" r="40%">
            <stop offset="0%" stopColor="rgba(236, 72, 153, 0.3)" />
            <stop offset="70%" stopColor="rgba(236, 72, 153, 0.1)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>

          <filter id="blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" />
          </filter>
        </defs>
        
        {/* Base gradient background */}
        <rect width="100%" height="100%" fill="url(#bg-gradient)" />
        
        {/* Flowing cosmic lines */}
        <g opacity="0.6" filter="url(#blur)">
          <path
            d="M-200,400 Q400,200 800,400 T1600,300 Q1800,250 2000,200"
            stroke="url(#glow1)"
            strokeWidth="2"
            fill="none"
            className="animate-pulse"
          />
          <path
            d="M-100,600 Q300,450 700,550 T1500,450 Q1700,400 1900,350"
            stroke="url(#glow2)"
            strokeWidth="1.5"
            fill="none"
            className="animate-pulse"
            style={{ animationDelay: '1s' }}
          />
          <path
            d="M-150,800 Q350,650 750,750 T1550,650 Q1750,600 1950,550"
            stroke="url(#glow3)"
            strokeWidth="1"
            fill="none"
            className="animate-pulse"
            style={{ animationDelay: '2s' }}
          />
        </g>
        
        {/* Glowing orbs */}
        <g opacity="0.8">
          <circle cx="300" cy="200" r="150" fill="url(#glow1)" className="animate-float" />
          <circle cx="1200" cy="400" r="120" fill="url(#glow2)" className="animate-float" style={{ animationDelay: '3s' }} />
          <circle cx="1600" cy="700" r="100" fill="url(#glow3)" className="animate-float" style={{ animationDelay: '5s' }} />
          <circle cx="400" cy="800" r="80" fill="url(#glow1)" className="animate-float" style={{ animationDelay: '7s' }} />
        </g>
        
        {/* Tech grid pattern */}
        <g opacity="0.1" stroke="rgba(139, 92, 246, 0.3)" strokeWidth="0.5">
          <defs>
            <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M 100 0 L 0 0 0 100" fill="none" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </g>
        
        {/* Floating particles */}
        <g opacity="0.4">
          {Array.from({ length: 50 }).map((_, i) => (
            <circle
              key={i}
              cx={Math.random() * 1920}
              cy={Math.random() * 1080}
              r={Math.random() * 2 + 0.5}
              fill="rgba(139, 92, 246, 0.6)"
              className="animate-pulse"
              style={{ 
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}