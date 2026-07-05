import { useState, useRef, FormEvent, ChangeEvent } from 'react';
import emailjs from '@emailjs/browser';
import { validateContactForm, ContactFormData, ValidationErrors } from '../utils/validation';

// EmailJS configuration - replace these with your actual IDs from emailjs.com
const EMAILJS_SERVICE_ID = 'service_portfolio'; // Create at emailjs.com > Email Services
const EMAILJS_TEMPLATE_ID = 'template_contact'; // Create at emailjs.com > Email Templates
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';    // Get from emailjs.com > Account > API Keys

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState<ContactFormData>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ValidationErrors]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const v = validateContactForm(formData);
    if (Object.keys(v).length > 0) { setErrors(v); return; }
    setErrors({});
    setStatus('sending');

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current!,
        EMAILJS_PUBLIC_KEY
      );
      setStatus('sent');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  const inputClass = "w-full px-4 py-3.5 rounded-xl text-sm text-gray-800 placeholder:text-gray-400 outline-none transition-all duration-300 border border-gray-200/80 bg-white/60 backdrop-blur-sm focus:border-brand-400 focus:ring-2 focus:ring-brand-100 focus:bg-white focus:shadow-sm";

  return (
    <div>
      {status === 'sent' && (
        <div className="mb-5 px-4 py-3.5 rounded-xl text-sm border flex items-center gap-2 animate-fade-in" style={{ background: 'linear-gradient(135deg, #ecfdf5, #f0fdf4)', borderColor: '#86efac', color: '#15803d' }} role="alert">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" /></svg>
          Message sent successfully!
        </div>
      )}
      {status === 'error' && (
        <div className="mb-5 px-4 py-3.5 rounded-xl text-sm border flex items-center gap-2 animate-fade-in" style={{ background: '#fef2f2', borderColor: '#fca5a5', color: '#b91c1c' }} role="alert">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" /></svg>
          Failed to send. Please try again or email directly.
        </div>
      )}
      <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wider">Name</label>
          <input type="text" id="contact-name" name="name" value={formData.name} onChange={handleChange} placeholder="Your name" aria-required="true" className={inputClass} />
          {errors.name && <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1" role="alert"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-3 h-3"><path fillRule="evenodd" d="M8 15A7 7 0 108 1a7 7 0 000 14zm.75-10.25a.75.75 0 00-1.5 0v4.5a.75.75 0 001.5 0v-4.5zM8 11a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd" /></svg>{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wider">Email</label>
          <input type="email" id="contact-email" name="email" value={formData.email} onChange={handleChange} placeholder="your@email.com" aria-required="true" className={inputClass} />
          {errors.email && <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1" role="alert"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-3 h-3"><path fillRule="evenodd" d="M8 15A7 7 0 108 1a7 7 0 000 14zm.75-10.25a.75.75 0 00-1.5 0v4.5a.75.75 0 001.5 0v-4.5zM8 11a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd" /></svg>{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="contact-message" className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wider">Message</label>
          <textarea id="contact-message" name="message" rows={4} value={formData.message} onChange={handleChange} placeholder="Your message..." aria-required="true" className={`${inputClass} resize-y`} />
          {errors.message && <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1" role="alert"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-3 h-3"><path fillRule="evenodd" d="M8 15A7 7 0 108 1a7 7 0 000 14zm.75-10.25a.75.75 0 00-1.5 0v4.5a.75.75 0 001.5 0v-4.5zM8 11a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd" /></svg>{errors.message}</p>}
        </div>
        <button
          type="submit"
          disabled={status === 'sending'}
          className={`btn-primary w-full justify-center mt-2 ${status === 'sending' ? 'opacity-70 cursor-not-allowed' : ''}`}
        >
          {status === 'sending' ? (
            <>
              <svg className="animate-spin w-4 h-4 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
              Sending...
            </>
          ) : (
            <>
              Send Message
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 ml-2"><path d="M3.105 2.289a.75.75 0 00-.826.95l1.414 4.925A1.5 1.5 0 005.135 9.25h6.115a.75.75 0 010 1.5H5.135a1.5 1.5 0 00-1.442 1.086l-1.414 4.926a.75.75 0 00.826.95 28.896 28.896 0 0015.293-7.154.75.75 0 000-1.115A28.897 28.897 0 003.105 2.289z" /></svg>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
