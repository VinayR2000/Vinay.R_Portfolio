import { resumeData } from '../data/resume';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export function Experience() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();
  const { experience } = resumeData;

  return (
    <section id="experience" className="py-28 px-4 sm:px-6 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 section-divider w-full" />

      <div ref={ref as React.RefObject<HTMLDivElement>} className={`max-w-4xl mx-auto transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <h2 className="section-heading">💼 Experience</h2>
        <p className="section-subheading">My professional journey</p>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[22px] sm:left-[26px] top-8 bottom-8 w-[2px] hidden sm:block" style={{ background: 'linear-gradient(180deg, rgba(76,110,245,0.3), rgba(121,80,242,0.2), rgba(76,110,245,0.05))' }} />

          <div className="space-y-8">
            {experience.map((entry, idx) => (
              <div key={`${entry.company}-${entry.tenure}`} className="relative flex gap-6 sm:gap-8 group">
                {/* Timeline dot */}
                <div className="hidden sm:flex flex-col items-center pt-8">
                  <div className="w-3 h-3 rounded-full bg-gradient-to-r from-brand-500 to-purple-500 ring-4 ring-brand-50 group-hover:ring-brand-100 transition-all duration-300 group-hover:scale-125" />
                </div>

                <div className="flex-1 glass-card glass-card-hover p-7 sm:p-8 relative overflow-hidden">
                  {/* Animated gradient border top */}
                  <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-brand-400 via-purple-400 to-pink-400 opacity-70 group-hover:opacity-100 transition-opacity animate-gradient" style={{ backgroundSize: '200% 200%' }} />

                  {/* Corner glow on hover */}
                  <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: 'radial-gradient(circle, rgba(76,110,245,0.06), transparent 70%)' }} />

                  <div className="mb-5 flex items-start justify-between flex-wrap gap-3 relative">
                    <div>
                      <h3 className="text-lg sm:text-xl font-display font-bold text-gray-800 group-hover:text-brand-700 transition-colors">{entry.title}</h3>
                      <p className="text-brand-600 font-semibold mt-1 text-sm">{entry.company}</p>
                      <p className="text-xs text-gray-400 mt-1.5 flex items-center gap-1.5">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 text-gray-300"><path fillRule="evenodd" d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 103 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 002.274 1.765 11.307 11.307 0 00.757.433l.04.021.01.005.004.002h.001z" clipRule="evenodd" /></svg>
                        {entry.location}
                      </p>
                    </div>
                    <span className="text-xs px-4 py-1.5 rounded-full font-semibold border" style={{ background: 'linear-gradient(135deg, #f0f4ff, #f8f0ff)', color: '#4c6ef5', borderColor: '#dbe4ff' }}>
                      {entry.tenure}
                    </span>
                  </div>

                  <ul className="space-y-3 relative">
                    {entry.responsibilities.map((resp, index) => (
                      <li key={index} className="flex items-start gap-3 text-gray-600 text-sm leading-relaxed group/item">
                        <span className="mt-[7px] h-2 w-2 rounded-full bg-gradient-to-r from-brand-400 to-purple-400 flex-shrink-0 group-hover/item:scale-125 transition-transform" />
                        <span className="group-hover/item:text-gray-800 transition-colors">{resp}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Entry index watermark */}
                  <div className="absolute bottom-4 right-6 text-7xl font-bold text-brand-50/60 font-display pointer-events-none select-none">
                    {String(idx + 1).padStart(2, '0')}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
