import { useState } from 'react';
import { resumeData } from '../data/resume';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const categoryMeta: Record<string, { gradient: string; icon: string; glow: string }> = {
  'Languages': { gradient: 'from-brand-500 to-brand-700', icon: '💻', glow: 'rgba(76,110,245,0.2)' },
  'Frameworks': { gradient: 'from-violet-500 to-purple-700', icon: '⚙️', glow: 'rgba(139,92,246,0.2)' },
  'CI/CD Tools': { gradient: 'from-amber-400 to-orange-500', icon: '🔧', glow: 'rgba(245,158,11,0.2)' },
  'Databases': { gradient: 'from-emerald-400 to-teal-600', icon: '🗄️', glow: 'rgba(16,185,129,0.2)' },
  'Cloud Services': { gradient: 'from-sky-400 to-blue-600', icon: '☁️', glow: 'rgba(14,165,233,0.2)' },
  'UI Frameworks': { gradient: 'from-pink-400 to-rose-600', icon: '🎨', glow: 'rgba(244,63,94,0.2)' },
  'Containerization': { gradient: 'from-cyan-400 to-blue-500', icon: '📦', glow: 'rgba(6,182,212,0.2)' },
  'Architecture': { gradient: 'from-fuchsia-400 to-purple-600', icon: '🏗️', glow: 'rgba(192,38,211,0.2)' },
  'Event Streaming Platforms': { gradient: 'from-orange-400 to-red-500', icon: '📡', glow: 'rgba(249,115,22,0.2)' },
  'AI & ML Tools': { gradient: 'from-violet-400 to-fuchsia-500', icon: '🤖', glow: 'rgba(167,139,250,0.2)' },
  'Tools': { gradient: 'from-teal-400 to-emerald-600', icon: '🛠️', glow: 'rgba(20,184,166,0.2)' },
  'Operating Systems': { gradient: 'from-indigo-400 to-blue-600', icon: '💿', glow: 'rgba(99,102,241,0.2)' },
};

export function Skills() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();
  const { skills } = resumeData;
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section id="skills" className="py-28 px-4 sm:px-6 relative">
      {/* Section accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 section-divider w-full" />

      <div ref={ref as React.RefObject<HTMLDivElement>} className={`max-w-4xl mx-auto transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <h2 className="section-heading">⚡ Skills & Expertise</h2>
        <p className="section-subheading">Technologies and tools I work with daily</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {skills.map((category, idx) => {
            const meta = categoryMeta[category.category] || { gradient: 'from-gray-400 to-gray-600', icon: '📁', glow: 'rgba(0,0,0,0.1)' };
            const isOpen = expanded === category.category;

            return (
              <div
                key={category.category}
                className={`glass-card glass-card-hover overflow-hidden transition-all duration-500 ${isOpen ? 'sm:col-span-2' : ''}`}
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <button
                  onClick={() => setExpanded(isOpen ? null : category.category)}
                  className="w-full p-5 text-left flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-11 h-11 rounded-xl bg-gradient-to-br ${meta.gradient} flex items-center justify-center text-lg shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}
                      style={{ boxShadow: `0 8px 20px ${meta.glow}` }}
                    >
                      {meta.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 text-sm group-hover:text-brand-700 transition-colors">{category.category}</h3>
                      <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">{category.skills.length} skills</p>
                    </div>
                  </div>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-brand-50 rotate-180' : 'group-hover:bg-gray-50'}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-gray-400 group-hover:text-brand-500 transition-colors">
                      <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                    </svg>
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-2 border-t border-gray-100/80 animate-fade-in">
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, si) => (
                        <span
                          key={skill}
                          className="tech-badge opacity-0 animate-scale-in"
                          style={{ animationDelay: `${si * 0.04}s`, animationFillMode: 'forwards' }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
