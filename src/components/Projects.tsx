import { resumeData } from '../data/resume';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const projectMeta = [
  { icon: '🔧', gradient: 'from-brand-400 to-purple-500', glow: 'rgba(76,110,245,0.15)' },
  { icon: '📋', gradient: 'from-emerald-400 to-teal-500', glow: 'rgba(16,185,129,0.15)' },
  { icon: '🎫', gradient: 'from-amber-400 to-orange-500', glow: 'rgba(245,158,11,0.15)' },
  { icon: '🌐', gradient: 'from-sky-400 to-blue-500', glow: 'rgba(14,165,233,0.15)' },
];

export function Projects() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();
  const { projects } = resumeData;

  return (
    <section id="projects" className="py-28 px-4 sm:px-6 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 section-divider w-full" />

      <div ref={ref as React.RefObject<HTMLDivElement>} className={`max-w-4xl mx-auto transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <h2 className="section-heading">🚀 Projects</h2>
        <p className="section-subheading">Notable work I've contributed to</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project, index) => {
            const meta = projectMeta[index] || projectMeta[0];
            return (
              <div key={project.name} className="group relative opacity-0 animate-fade-in-up" style={{ animationDelay: `${index * 0.15}s`, animationFillMode: 'forwards' }}>
                {/* Gradient border effect */}
                <div className="absolute -inset-[1px] rounded-[1.35rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: `linear-gradient(135deg, ${meta.glow.replace('0.15', '0.4')}, transparent, ${meta.glow.replace('0.15', '0.3')})` }} />

                <div className="glass-card glass-card-hover p-7 relative overflow-hidden">
                  {/* Background pattern on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ background: `radial-gradient(circle at 80% 20%, ${meta.glow}, transparent 50%)` }} />

                  <div className="flex items-start gap-4 mb-4 relative">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${meta.gradient} flex items-center justify-center text-xl shadow-lg flex-shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-all duration-400`}
                      style={{ boxShadow: `0 8px 25px ${meta.glow}` }}
                    >
                      {meta.icon}
                    </div>
                    <div className="pt-1">
                      <h3 className="text-base font-bold text-gray-800 group-hover:text-brand-600 transition-colors">
                        {project.name}
                      </h3>
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed relative group-hover:text-gray-600 transition-colors">{project.description}</p>

                  {/* Bottom accent line */}
                  <div className="absolute bottom-0 left-6 right-6 h-[2px] rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500" style={{ background: `linear-gradient(90deg, transparent, ${meta.glow.replace('0.15', '0.5')}, transparent)` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
