/**
 * Ultra-premium animated hexagon orbit with multiple orbital tracks,
 * comet-trail dots, SVG gradient arcs, connected constellation lines,
 * floating tech nodes, and layered depth effects.
 */

const orbitIcons = [
  { label: 'API', angle: 270, icon: 'api', color: '#fbbf24' },
  { label: 'DB', angle: 330, icon: 'db', color: '#60a5fa' },
  { label: 'Cloud', angle: 30, icon: 'cloud', color: '#22d3ee' },
  { label: 'CI/CD', angle: 210, icon: 'cicd', color: '#4ade80' },
  { label: 'Auth', angle: 150, icon: 'auth', color: '#f97316' },
  { label: 'Queue', angle: 90, icon: 'queue', color: '#a78bfa' },
];

function TechIcon({ type, color }: { type: string; color: string }) {
  const style = { color };
  switch (type) {
    case 'api':
      return <svg style={style} className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>;
    case 'db':
      return <svg style={style} className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M20 5v6c0 1.657-3.582 3-8 3s-8-1.343-8-3V5" /><path d="M20 11v6c0 1.657-3.582 3-8 3s-8-1.343-8-3v-6" /></svg>;
    case 'cloud':
      return <svg style={style} className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17.5 19H9a7 7 0 11.1-14 5.5 5.5 0 0110.17 3.14A4.5 4.5 0 0117.5 19z" /></svg>;
    case 'cicd':
      return <svg style={style} className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2v6h-6" /><path d="M3 12a9 9 0 0115-6.7L21 8" /><path d="M3 22v-6h6" /><path d="M21 12a9 9 0 01-15 6.7L3 16" /></svg>;
    case 'auth':
      return <svg style={style} className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0110 0v4" /><circle cx="12" cy="16" r="1.5" fill="currentColor" stroke="none" /></svg>;
    case 'queue':
      return <svg style={style} className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="5" rx="1.5" /><rect x="2" y="16" width="20" height="5" rx="1.5" /><path d="M12 8v3m0 2v3" /><path d="M9 13l3 3 3-3" /></svg>;
    default:
      return null;
  }
}

function getIconPosition(angle: number, radius: number) {
  const rad = (angle * Math.PI) / 180;
  return { x: Math.cos(rad) * radius, y: Math.sin(rad) * radius };
}

export function HexagonOrbit() {
  const radius = 150;
  const containerSize = 420;
  const center = containerSize / 2;

  return (
    <div className="relative w-[300px] h-[300px] sm:w-[360px] sm:h-[360px] lg:w-[420px] lg:h-[420px]">
      <style>{`
        @keyframes orbit-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes orbit-spin-reverse { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
        @keyframes dash-flow { to { stroke-dashoffset: -60; } }
        @keyframes dash-flow-reverse { to { stroke-dashoffset: 60; } }
        @keyframes pulse-line { 0%,100% { opacity: 0.12; } 50% { opacity: 0.45; } }
        @keyframes pulse-glow { 0%,100% { opacity: 0.5; transform: scale(1); } 50% { opacity: 1; transform: scale(1.4); } }
        @keyframes float-icon {
          0%,100% { transform: translate(var(--tx), var(--ty)); }
          50% { transform: translate(var(--tx), calc(var(--ty) - 8px)); }
        }
        @keyframes node-pulse {
          0%,100% { box-shadow: 0 0 6px var(--gc), 0 0 15px transparent; border-color: var(--bc); }
          50% { box-shadow: 0 0 14px var(--gc), 0 0 35px var(--gc); border-color: var(--bc2); }
        }
        @keyframes center-breathe {
          0%,100% { transform: scale(1); box-shadow: 0 0 30px rgba(233,69,96,0.15), 0 0 60px rgba(233,69,96,0.05); }
          50% { transform: scale(1.06); box-shadow: 0 0 50px rgba(233,69,96,0.3), 0 0 100px rgba(233,69,96,0.1); }
        }
        @keyframes arc-rotate { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes arc-rotate-reverse { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
        @keyframes comet {
          0% { transform: rotate(0deg) translateX(var(--cr)); opacity: 1; }
          100% { transform: rotate(360deg) translateX(var(--cr)); opacity: 1; }
        }
        @keyframes ripple {
          0% { transform: translate(-50%,-50%) scale(0.8); opacity: 0.4; }
          100% { transform: translate(-50%,-50%) scale(2.5); opacity: 0; }
        }
        @keyframes hex-rotate { from { transform: translate(-50%,-50%) rotate(0deg); } to { transform: translate(-50%,-50%) rotate(360deg); } }
        @keyframes hex-rotate-reverse { from { transform: translate(-50%,-50%) rotate(0deg); } to { transform: translate(-50%,-50%) rotate(-360deg); } }
      `}</style>

      {/* === LAYERED GLOWS === */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full" style={{ background: 'radial-gradient(circle, rgba(233,69,96,0.06) 0%, transparent 70%)' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full" style={{ background: 'radial-gradient(circle, rgba(76,110,245,0.04) 0%, transparent 60%)' }} />

      {/* === RIPPLE EFFECTS from center === */}
      {[0, 2, 4].map((delay) => (
        <div key={delay} className="absolute top-1/2 left-1/2 w-24 h-24 rounded-full pointer-events-none" style={{ border: '1px solid rgba(233,69,96,0.15)', animation: `ripple 4s ease-out infinite`, animationDelay: `${delay}s` }} />
      ))}

      {/* === SVG GRADIENT ARC RINGS (the fancy rotating arcs) === */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 420 420" style={{ animation: 'arc-rotate 20s linear infinite' }}>
        <defs>
          <linearGradient id="arc1-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e94560" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#ff6b35" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#e94560" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle cx="210" cy="210" r="165" fill="none" stroke="url(#arc1-grad)" strokeWidth="2" strokeDasharray="180 840" strokeLinecap="round" />
      </svg>

      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 420 420" style={{ animation: 'arc-rotate-reverse 15s linear infinite' }}>
        <defs>
          <linearGradient id="arc2-grad" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4c6ef5" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#4c6ef5" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle cx="210" cy="210" r="140" fill="none" stroke="url(#arc2-grad)" strokeWidth="1.5" strokeDasharray="120 760" strokeLinecap="round" />
      </svg>

      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 420 420" style={{ animation: 'arc-rotate 30s linear infinite' }}>
        <defs>
          <linearGradient id="arc3-grad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle cx="210" cy="210" r="190" fill="none" stroke="url(#arc3-grad)" strokeWidth="1" strokeDasharray="90 1100" strokeLinecap="round" />
      </svg>

      {/* === DASHED ORBIT RINGS === */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[115%] h-[115%] rounded-full" style={{ border: '1px dashed rgba(233,69,96,0.08)', animation: 'orbit-spin 60s linear infinite' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[75%] h-[75%] rounded-full" style={{ border: '1px dashed rgba(76,110,245,0.08)', animation: 'orbit-spin-reverse 40s linear infinite' }} />

      {/* === COMET DOTS orbiting on tracks === */}
      {/* Track 1 - large orbit */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[78%] h-[78%] rounded-full" style={{ border: '1px solid rgba(233,69,96,0.1)' }}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ width: 0, height: 0, '--cr': '130px', animation: 'comet 7s linear infinite' } as React.CSSProperties}>
          <div className="w-3.5 h-3.5 rounded-full -translate-x-1/2 -translate-y-1/2" style={{ background: 'radial-gradient(circle, #e94560 30%, transparent 70%)', boxShadow: '0 0 10px #e94560, 0 0 25px rgba(233,69,96,0.6), 0 0 50px rgba(233,69,96,0.2)' }} />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ width: 0, height: 0, '--cr': '130px', animation: 'comet 7s linear infinite', animationDelay: '-3.5s' } as React.CSSProperties}>
          <div className="w-2.5 h-2.5 rounded-full -translate-x-1/2 -translate-y-1/2" style={{ background: 'radial-gradient(circle, #ff6b35 30%, transparent 70%)', boxShadow: '0 0 8px #ff6b35, 0 0 20px rgba(255,107,53,0.5)' }} />
        </div>
      </div>

      {/* Track 2 - smaller inner orbit */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[48%] h-[48%] rounded-full" style={{ border: '1px solid rgba(76,110,245,0.08)' }}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ width: 0, height: 0, '--cr': '80px', animation: 'comet 5s linear infinite reverse' } as React.CSSProperties}>
          <div className="w-2 h-2 rounded-full -translate-x-1/2 -translate-y-1/2" style={{ background: 'radial-gradient(circle, #4c6ef5 30%, transparent 70%)', boxShadow: '0 0 8px #4c6ef5, 0 0 18px rgba(76,110,245,0.5)' }} />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ width: 0, height: 0, '--cr': '80px', animation: 'comet 5s linear infinite reverse', animationDelay: '-2.5s' } as React.CSSProperties}>
          <div className="w-1.5 h-1.5 rounded-full -translate-x-1/2 -translate-y-1/2" style={{ background: 'radial-gradient(circle, #22d3ee 30%, transparent 70%)', boxShadow: '0 0 6px #22d3ee, 0 0 14px rgba(34,211,238,0.4)' }} />
        </div>
      </div>

      {/* === CONNECTION LINES (constellation web) === */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox={`0 0 ${containerSize} ${containerSize}`}>
        <defs>
          <linearGradient id="conn-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e94560" stopOpacity="0.5" />
            <stop offset="50%" stopColor="#ff6b35" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#4c6ef5" stopOpacity="0.5" />
          </linearGradient>
          <linearGradient id="conn-grad-2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.35" />
          </linearGradient>
          <filter id="glow-filter">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Hexagon edge connections */}
        {orbitIcons.map((item, i) => {
          const next = orbitIcons[(i + 1) % orbitIcons.length];
          const p1 = getIconPosition(item.angle, radius);
          const p2 = getIconPosition(next.angle, radius);
          return (
            <line
              key={`edge-${i}`}
              x1={center + p1.x} y1={center + p1.y}
              x2={center + p2.x} y2={center + p2.y}
              stroke="url(#conn-grad-1)" strokeWidth="1"
              strokeDasharray="8 5"
              filter="url(#glow-filter)"
              style={{ animation: `dash-flow 4s linear infinite`, animationDelay: `${i * 0.4}s` }}
            />
          );
        })}

        {/* Cross connections (every other) */}
        {orbitIcons.slice(0, 3).map((item, i) => {
          const opp = orbitIcons[i + 3];
          const p1 = getIconPosition(item.angle, radius);
          const p2 = getIconPosition(opp.angle, radius);
          return (
            <line
              key={`cross-${i}`}
              x1={center + p1.x} y1={center + p1.y}
              x2={center + p2.x} y2={center + p2.y}
              stroke="url(#conn-grad-2)" strokeWidth="0.6"
              strokeDasharray="4 8"
              style={{ animation: `dash-flow-reverse 5s linear infinite`, animationDelay: `${1 + i * 0.6}s`, opacity: 0.3 }}
            />
          );
        })}

        {/* Center spokes */}
        {orbitIcons.map((item, i) => {
          const p = getIconPosition(item.angle, radius);
          return (
            <line
              key={`spoke-${i}`}
              x1={center} y1={center}
              x2={center + p.x} y2={center + p.y}
              stroke={item.color} strokeWidth="0.5"
              strokeDasharray="3 9" opacity="0.2"
              style={{ animation: `dash-flow 3s linear infinite`, animationDelay: `${i * 0.2}s` }}
            />
          );
        })}
      </svg>

      {/* === 3D HEXAGON LAYERS === */}
      {/* Rotating outer hex */}
      <svg className="absolute top-1/2 left-1/2" width="170" height="170" viewBox="0 0 170 170" style={{ animation: 'hex-rotate 40s linear infinite' }}>
        <defs>
          <linearGradient id="hex-outer-g" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e94560" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#ff6b35" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <polygon points={hexPoints(170, 2)} fill="none" stroke="url(#hex-outer-g)" strokeWidth="2" strokeLinejoin="round" />
      </svg>

      {/* Counter-rotating middle hex */}
      <svg className="absolute top-1/2 left-1/2" width="125" height="125" viewBox="0 0 125 125" style={{ animation: 'hex-rotate-reverse 55s linear infinite' }}>
        <defs>
          <linearGradient id="hex-mid-g" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4c6ef5" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#e94560" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <polygon points={hexPoints(125, 1.5)} fill="none" stroke="url(#hex-mid-g)" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>

      {/* Static innermost hex */}
      <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" width="80" height="80" viewBox="0 0 80 80">
        <polygon points={hexPoints(80, 1)} fill="none" stroke="rgba(233,69,96,0.2)" strokeWidth="1" strokeLinejoin="round" />
      </svg>

      {/* === CENTER ICON === */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ animation: 'center-breathe 4s ease-in-out infinite' }}>
        <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full flex items-center justify-center relative" style={{ background: 'rgba(233,69,96,0.08)', border: '2px solid rgba(233,69,96,0.5)', backdropFilter: 'blur(4px)' }}>
          <div className="absolute inset-1.5 rounded-full" style={{ border: '1px solid rgba(233,69,96,0.12)' }} />
          <div className="absolute inset-0 rounded-full" style={{ background: 'radial-gradient(circle at 30% 30%, rgba(233,69,96,0.12), transparent 60%)' }} />
          <span className="text-xl sm:text-2xl font-mono font-bold" style={{ color: '#e94560', textShadow: '0 0 10px rgba(233,69,96,0.4)' }}>&lt;/&gt;</span>
        </div>
      </div>

      {/* === ORBITING TECH ICONS === */}
      {orbitIcons.map((item, i) => {
        const pos = getIconPosition(item.angle, radius);
        return (
          <div
            key={item.label}
            className="absolute top-1/2 left-1/2 flex flex-col items-center"
            style={{
              '--tx': `calc(-50% + ${pos.x}px)`,
              '--ty': `calc(-50% + ${pos.y}px)`,
              transform: `translate(calc(-50% + ${pos.x}px), calc(-50% + ${pos.y}px))`,
              animation: `float-icon ${3 + i * 0.5}s ease-in-out infinite`,
              animationDelay: `${i * 0.4}s`,
            } as React.CSSProperties}
          >
            <div
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-130 relative group"
              style={{
                '--gc': `${item.color}50`,
                '--bc': `${item.color}40`,
                '--bc2': `${item.color}80`,
                background: 'rgba(10,12,20,0.95)',
                border: `1.5px solid ${item.color}40`,
                animation: `node-pulse 3.5s ease-in-out infinite`,
                animationDelay: `${i * 0.6}s`,
                backdropFilter: 'blur(4px)',
              } as React.CSSProperties}
            >
              {/* Inner glow ring on hover */}
              <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ boxShadow: `inset 0 0 12px ${item.color}30, 0 0 20px ${item.color}40` }} />
              <TechIcon type={item.icon} color={item.color} />
            </div>
            <span className="text-[9px] sm:text-[10px] text-gray-400 mt-2 font-medium tracking-wider uppercase" style={{ textShadow: '0 0 8px rgba(0,0,0,0.8)' }}>{item.label}</span>
          </div>
        );
      })}

      {/* === MICRO PARTICLES === */}
      {[
        { top: '3%', left: '50%', size: 2.5, color: '#e94560', delay: 0 },
        { top: '80%', left: '88%', size: 2, color: '#ff6b35', delay: 1.2 },
        { top: '25%', left: '5%', size: 1.5, color: '#22d3ee', delay: 2 },
        { top: '10%', left: '85%', size: 1.5, color: '#60a5fa', delay: 0.6 },
        { top: '85%', left: '12%', size: 1, color: '#a78bfa', delay: 2.8 },
        { top: '65%', left: '3%', size: 1, color: '#4ade80', delay: 3.2 },
        { top: '40%', left: '95%', size: 1, color: '#fbbf24', delay: 1.6 },
        { top: '92%', left: '55%', size: 1.5, color: '#e94560', delay: 3.8 },
      ].map((p, i) => (
        <div key={i} className="absolute" style={{ top: p.top, left: p.left }}>
          <div className="rounded-full" style={{ width: `${p.size * 4}px`, height: `${p.size * 4}px`, background: p.color, boxShadow: `0 0 ${p.size * 4}px ${p.color}, 0 0 ${p.size * 8}px ${p.color}60`, animation: `pulse-glow ${2.5 + i * 0.3}s ease-in-out infinite`, animationDelay: `${p.delay}s` }} />
        </div>
      ))}
    </div>
  );
}

function hexPoints(size: number, strokeWidth: number): string {
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - strokeWidth;
  return Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 3) * i - Math.PI / 2;
    return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
  }).join(' ');
}
