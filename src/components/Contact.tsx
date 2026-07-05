import { resumeData } from '../data/resume';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { ContactForm } from './ContactForm';

export function Contact() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();
  const { contact } = resumeData;

  return (
    <section id="contact" className="py-28 px-4 sm:px-6 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 section-divider w-full" />

      <div ref={ref as React.RefObject<HTMLDivElement>} className={`max-w-4xl mx-auto transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <h2 className="section-heading">📬 Get In Touch</h2>
        <p className="section-subheading">I'm always open to discussing new opportunities</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            {[
              { href: `mailto:${contact.email}`, icon: 'email', gradient: 'from-brand-500 to-purple-600', glow: 'rgba(76,110,245,0.2)', label: 'Email', value: contact.email },
              { href: `tel:${contact.phone}`, icon: 'phone', gradient: 'from-emerald-400 to-teal-500', glow: 'rgba(16,185,129,0.2)', label: 'Phone', value: contact.phone },
              { href: `https://${contact.linkedin}`, icon: 'linkedin', gradient: 'from-blue-500 to-indigo-600', glow: 'rgba(59,130,246,0.2)', label: 'LinkedIn', value: 'Vinay R', external: true },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="glass-card glass-card-hover flex items-center gap-4 p-5 group"
              >
                <div
                  className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}
                  style={{ boxShadow: `0 6px 20px ${item.glow}` }}
                >
                  {item.icon === 'email' && <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-white"><path d="M3 4a2 2 0 00-2 2v1.161l8.441 4.221a1.25 1.25 0 001.118 0L19 7.162V6a2 2 0 00-2-2H3z" /><path d="M19 8.839l-7.77 3.885a2.75 2.75 0 01-2.46 0L1 8.839V14a2 2 0 002 2h14a2 2 0 002-2V8.839z" /></svg>}
                  {item.icon === 'phone' && <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-white"><path fillRule="evenodd" d="M2 3.5A1.5 1.5 0 013.5 2h1.148a1.5 1.5 0 011.465 1.175l.716 3.223a1.5 1.5 0 01-1.052 1.767l-.933.267c-.41.117-.643.555-.48.95a11.542 11.542 0 006.254 6.254c.395.163.833-.07.95-.48l.267-.933a1.5 1.5 0 011.767-1.052l3.223.716A1.5 1.5 0 0118 15.352V16.5a1.5 1.5 0 01-1.5 1.5H15c-1.149 0-2.263-.15-3.326-.43A13.022 13.022 0 012.43 8.326 13.019 13.019 0 012 5V3.5z" clipRule="evenodd" /></svg>}
                  {item.icon === 'linkedin' && <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-white"><path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z" /></svg>}
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium">{item.label}</p>
                  <p className="text-gray-800 text-sm font-semibold group-hover:text-brand-600 transition-colors">{item.value}</p>
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-gray-300 ml-auto opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                  <path fillRule="evenodd" d="M5 10a.75.75 0 01.75-.75h6.638L10.23 7.29a.75.75 0 111.04-1.08l3.5 3.25a.75.75 0 010 1.08l-3.5 3.25a.75.75 0 11-1.04-1.08l2.158-1.96H5.75A.75.75 0 015 10z" clipRule="evenodd" />
                </svg>
              </a>
            ))}
          </div>

          <div className="relative group">
            {/* Form card gradient border */}
            <div className="absolute -inset-[1px] rounded-[1.35rem] opacity-40 group-hover:opacity-60 transition-opacity duration-500" style={{ background: 'linear-gradient(135deg, rgba(76,110,245,0.2), transparent, rgba(121,80,242,0.15))' }} />
            <div className="glass-card p-7 relative">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
