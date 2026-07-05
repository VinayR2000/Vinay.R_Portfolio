import { useState, useCallback } from 'react';
import { useScrollSpy } from '../hooks/useScrollSpy';

const sections = [
  { id: 'hero', label: 'Home' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

const sectionIds = sections.map((s) => s.id);

export function Navbar() {
  const activeSection = useScrollSpy(sectionIds);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  }, []);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-2xl border-b border-gray-200/40" style={{ background: 'rgba(250, 251, 255, 0.85)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <a href="#hero" onClick={(e) => { e.preventDefault(); handleLinkClick('hero'); }} className="text-xl font-display font-bold gradient-text hover:opacity-80 transition-opacity">
            Vinay R
          </a>

          <nav className="hidden md:flex items-center gap-0.5 p-1.5 rounded-2xl" style={{ background: 'rgba(241, 245, 255, 0.6)' }} aria-label="Main navigation">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => handleLinkClick(section.id)}
                className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeSection === section.id
                    ? 'text-brand-700 shadow-sm'
                    : 'text-gray-500 hover:text-brand-600'
                }`}
              >
                {activeSection === section.id && (
                  <span className="absolute inset-0 bg-white rounded-xl shadow-sm" style={{ boxShadow: '0 2px 8px rgba(76, 110, 245, 0.08)' }} />
                )}
                <span className="relative z-10">{section.label}</span>
              </button>
            ))}
          </nav>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2.5 text-gray-500 hover:text-brand-600 rounded-xl hover:bg-brand-50/50 transition-all" aria-label="Toggle menu">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              {mobileMenuOpen ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />}
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-gray-100/50 animate-fade-in">
            {sections.map((section) => (
              <button key={section.id} onClick={() => handleLinkClick(section.id)} className={`block w-full text-left px-4 py-3 rounded-xl text-sm transition-all ${activeSection === section.id ? 'text-brand-700 bg-brand-50 font-medium shadow-sm' : 'text-gray-500 hover:text-brand-600 hover:bg-brand-50/50'}`}>
                {section.label}
              </button>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
