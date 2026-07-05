import { resumeData } from '../data/resume';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export function Education() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();
  const { education } = resumeData;

  return (
    <section id="education" className="py-28 px-4 sm:px-6 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 section-divider w-full" />

      <div ref={ref as React.RefObject<HTMLDivElement>} className={`max-w-3xl mx-auto transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <h2 className="section-heading">🎓 Education</h2>
        <p className="section-subheading">Academic background</p>

        {education.map((entry) => (
          <div key={entry.institution} className="group relative">
            {/* Gradient border */}
            <div className="absolute -inset-[1px] rounded-[1.35rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: 'linear-gradient(135deg, rgba(76,110,245,0.2), transparent, rgba(121,80,242,0.15))' }} />

            <div className="glass-card p-8 relative overflow-hidden">
              {/* Background accent */}
              <div className="absolute -top-20 -right-20 w-52 h-52 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-600 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(76,110,245,0.04), transparent 60%)' }} />

              <div className="flex items-start gap-5 relative">
                <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center shadow-lg group-hover:scale-105 group-hover:rotate-3 transition-all duration-300" style={{ boxShadow: '0 8px 25px rgba(76,110,245,0.2)' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7 text-white">
                    <path d="M11.7 2.805a.75.75 0 01.6 0A60.65 60.65 0 0122.83 8.72a.75.75 0 01-.231 1.337 49.949 49.949 0 00-9.902 3.912l-.003.002-.34.18a.75.75 0 01-.707 0A50.009 50.009 0 007.5 12.174v-.224c0-.131.067-.248.172-.311a.757.757 0 01.573-.054c1.756.426 3.554.752 5.384.972l.2.024a.75.75 0 01-.2 1.486 52.23 52.23 0 01-3.99-.741v3.948a.75.75 0 01-.317.614 56.11 56.11 0 00-3.897 3.014.75.75 0 01-1.29-.512V13.345a49.98 49.98 0 00-5.017-2.126.75.75 0 01-.23-1.337A60.653 60.653 0 0111.7 2.805z" />
                    <path d="M13.06 15.473a48.45 48.45 0 017.666-3.282c.134 1.414.22 2.843.255 4.285a.75.75 0 01-.46.71 47.878 47.878 0 00-8.105 4.342.75.75 0 01-.832 0 47.205 47.205 0 00-1.346-.866v-5.64a49.455 49.455 0 002.822 1.45z" />
                    <path d="M6.08 18.364a47.62 47.62 0 00-1.58 1.098V14.61a48.36 48.36 0 011.58.948v2.806z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-display font-bold text-gray-800 group-hover:text-brand-700 transition-colors">{entry.degree}</h3>
                  <p className="text-brand-600 font-semibold mt-1">{entry.institution}</p>
                  <p className="text-sm text-gray-400 mt-2 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-gray-300"><path fillRule="evenodd" d="M5.75 2a.75.75 0 01.75.75V4h7V2.75a.75.75 0 011.5 0V4h.25A2.75 2.75 0 0118 6.75v8.5A2.75 2.75 0 0115.25 18H4.75A2.75 2.75 0 012 15.25v-8.5A2.75 2.75 0 014.75 4H5V2.75A.75.75 0 015.75 2z" clipRule="evenodd" /></svg>
                    {entry.duration}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
