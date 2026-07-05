import { resumeData } from '../data/resume';
import { HexagonOrbit } from './HexagonOrbit';

export function Hero() {
  const { name, summary, contact } = resumeData;

  const handleContactClick = () => {
    const element = document.getElementById('contact');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center px-4 sm:px-6 lg:px-12 py-20 overflow-hidden" style={{ background: 'linear-gradient(135deg, #0f1117 0%, #131726 30%, #1a1f33 60%, #0f1117 100%)', backgroundSize: '400% 400%', animation: 'hero-bg-shift 15s ease infinite' }}>
      {/* Hero background color animation */}
      <style>{`
        @keyframes hero-bg-shift {
          0% { background-position: 0% 50%; }
          25% { background-position: 100% 50%; }
          50% { background-position: 50% 100%; }
          75% { background-position: 0% 100%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
      {/* Subtle background noise */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02]" aria-hidden="true" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.7\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")' }} />

      {/* Animated ambient color glows */}
      <div className="absolute top-[10%] left-[15%] w-[300px] h-[300px] rounded-full blur-3xl pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(76,110,245,0.08), transparent 70%)', animation: 'hero-bg-shift 12s ease infinite' }} />
      <div className="absolute bottom-[20%] right-[10%] w-[250px] h-[250px] rounded-full blur-3xl pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(233,69,96,0.06), transparent 70%)', animation: 'hero-bg-shift 10s ease infinite reverse' }} />
      <div className="absolute top-[50%] right-[30%] w-[200px] h-[200px] rounded-full blur-3xl pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.05), transparent 70%)', animation: 'hero-bg-shift 8s ease infinite', animationDelay: '3s' }} />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        {/* LEFT SIDE - Text content */}
        <div className="order-2 lg:order-1">
          {/* Open to work badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/10 mb-8" style={{ background: 'rgba(20, 20, 40, 0.7)' }}>
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
            </span>
            <span className="text-xs font-semibold text-white tracking-wider uppercase">Open to Work</span>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white mb-2 leading-tight">
            Hello! I am
          </h1>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold mb-6 leading-tight" style={{ background: 'linear-gradient(135deg, #ff4500, #ff6b35, #e94560, #c026d3, #7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundSize: '200% 200%', animation: 'hero-bg-shift 6s ease infinite' }}>
            {name}
          </h2>

          {/* Tagline */}
          <p className="text-base sm:text-lg mb-4">
            <span style={{ color: '#00d4aa' }} className="font-semibold">From backend to cloud</span>
            <span className="text-white font-semibold"> — scalable systems, engineered.</span>
          </p>
          <p className="text-sm sm:text-base text-gray-400 leading-relaxed mb-10 max-w-lg">
            {summary}
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-10">
            <button onClick={handleContactClick} className="btn-primary">
              Contact Me
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 ml-2"><path fillRule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clipRule="evenodd" /></svg>
            </button>
            <a href="/resume.pdf" download="Vinay_R_Resume.pdf" className="inline-flex items-center px-7 py-3.5 font-semibold rounded-2xl transition-all duration-300 text-sm text-gray-200 hover:-translate-y-[3px]" style={{ border: '2px solid rgba(255,255,255,0.25)', background: 'rgba(255,255,255,0.08)' }}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 mr-2"><path d="M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0016.5 9h-1.875a1.875 1.875 0 01-1.875-1.875V5.25A3.75 3.75 0 009 1.5H5.625z" /><path d="M12.971 1.816A5.23 5.23 0 0114.25 5.25v1.875c0 .207.168.375.375.375H16.5a5.23 5.23 0 013.434 1.279 9.768 9.768 0 00-6.963-6.963z" /></svg>
              Resume
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 ml-1.5"><path d="M10.75 2.75a.75.75 0 00-1.5 0v8.614L6.295 8.235a.75.75 0 10-1.09 1.03l4.25 4.5a.75.75 0 001.09 0l4.25-4.5a.75.75 0 00-1.09-1.03l-2.955 3.129V2.75z" /><path d="M3.5 12.75a.75.75 0 00-1.5 0v2.5A2.75 2.75 0 004.75 18h10.5A2.75 2.75 0 0018 15.25v-2.5a.75.75 0 00-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5z" /></svg>
            </a>
          </div>

          {/* Experienced in badge */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-500 font-medium">Experienced in</span>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-orange-400/30" style={{ background: 'rgba(255, 146, 43, 0.1)' }}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-orange-400"><path fillRule="evenodd" d="M4 16.5v-13h-.25a.75.75 0 010-1.5h12.5a.75.75 0 010 1.5H16v13h.25a.75.75 0 010 1.5h-3.5a.75.75 0 01-.75-.75v-2.5a.75.75 0 00-.75-.75h-2.5a.75.75 0 00-.75.75v2.5a.75.75 0 01-.75.75h-3.5a.75.75 0 010-1.5H4zm3-11a.5.5 0 01.5-.5h1a.5.5 0 01.5.5v1a.5.5 0 01-.5.5h-1a.5.5 0 01-.5-.5v-1zm.5 3.5a.5.5 0 00-.5.5v1a.5.5 0 00.5.5h1a.5.5 0 00.5-.5v-1a.5.5 0 00-.5-.5h-1zm3.5-3.5a.5.5 0 01.5-.5h1a.5.5 0 01.5.5v1a.5.5 0 01-.5.5h-1a.5.5 0 01-.5-.5v-1zm.5 3.5a.5.5 0 00-.5.5v1a.5.5 0 00.5.5h1a.5.5 0 00.5-.5v-1a.5.5 0 00-.5-.5h-1z" clipRule="evenodd" /></svg>
              <span className="text-sm font-semibold text-orange-400">Telecom Domain</span>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - Hexagon Orbit */}
        <div className="flex items-center justify-center order-1 lg:order-2">
          <HexagonOrbit />
        </div>
      </div>

      {/* Contact links - bottom bar */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.8s', opacity: 0 }}>
        <a href={`mailto:${contact.email}`} className="text-xs text-gray-500 hover:text-accent-teal transition-colors">{contact.email}</a>
        <span className="text-gray-700">•</span>
        <a href={`https://${contact.linkedin}`} target="_blank" rel="noopener noreferrer" className="text-xs text-gray-500 hover:text-accent-teal transition-colors">LinkedIn</a>
        <span className="text-gray-700">•</span>
        <a href={`tel:${contact.phone}`} className="text-xs text-gray-500 hover:text-accent-teal transition-colors">{contact.phone}</a>
      </div>

      {/* Gradient fade into light section */}
      <div className="absolute bottom-0 left-0 w-full h-24 pointer-events-none" style={{ background: 'linear-gradient(to bottom, transparent, #fafbff)' }} />
    </section>
  );
}
