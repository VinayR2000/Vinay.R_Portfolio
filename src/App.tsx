import { lazy, Suspense } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ScrollToTop } from './components/ScrollToTop';

const Skills = lazy(() => import('./components/Skills').then(m => ({ default: m.Skills })));
const Experience = lazy(() => import('./components/Experience').then(m => ({ default: m.Experience })));
const Projects = lazy(() => import('./components/Projects').then(m => ({ default: m.Projects })));
const Education = lazy(() => import('./components/Education').then(m => ({ default: m.Education })));
const Contact = lazy(() => import('./components/Contact').then(m => ({ default: m.Contact })));

function App() {
  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #fafbff 0%, #f0f4ff 25%, #faf8ff 50%, #f0f4ff 75%, #fafbff 100%)' }}>
      {/* Subtle dot grid pattern */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.35]" aria-hidden="true" style={{ backgroundImage: 'radial-gradient(circle, #c7d2fe 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

      {/* Background blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-[35%] -right-32 w-[550px] h-[550px] rounded-full blur-3xl animate-blob" style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.12), rgba(76,110,245,0.05))' }} />
        <div className="absolute top-[55%] -left-32 w-[450px] h-[450px] rounded-full blur-3xl animate-blob" style={{ animationDelay: '2s', background: 'radial-gradient(circle, rgba(244,114,182,0.08), rgba(251,191,36,0.04))' }} />
        <div className="absolute bottom-[15%] right-[15%] w-96 h-96 rounded-full blur-3xl animate-blob" style={{ animationDelay: '4s', background: 'radial-gradient(circle, rgba(139,92,246,0.08), rgba(76,110,245,0.03))' }} />
        <div className="absolute top-[20%] left-[25%] w-72 h-72 rounded-full blur-3xl animate-blob" style={{ animationDelay: '6s', background: 'radial-gradient(circle, rgba(34,211,238,0.06), transparent)' }} />
      </div>

      <Navbar />
      <main className="relative">
        <Hero />
        <Suspense fallback={null}>
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Contact />
        </Suspense>
      </main>
      <ScrollToTop />

      {/* Premium footer */}
      <footer className="relative py-12 text-center border-t border-gray-100/50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="gradient-text font-display font-bold text-lg">Vinay R</span>
          </div>
          <p className="text-sm text-gray-400">© 2024 · Crafted with React & Tailwind CSS</p>
          <div className="mt-4 flex items-center justify-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-300 animate-pulse-soft" />
            <span className="w-1.5 h-1.5 rounded-full bg-purple-300 animate-pulse-soft" style={{ animationDelay: '0.5s' }} />
            <span className="w-1.5 h-1.5 rounded-full bg-pink-300 animate-pulse-soft" style={{ animationDelay: '1s' }} />
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
