import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import type { ContactForm } from '@/types';

export default function Contact() {
  const [form, setForm] = useState<ContactForm>({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: any) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-6 bg-[#16162a]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[#6c63ff] text-sm font-semibold uppercase tracking-widest">Get In Touch</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2">
            Contact <span className="gradient-text">Me</span>
          </h2>
          <p className="text-[#a0a0c0] mt-4 max-w-xl mx-auto">
            Have a project in mind or want to collaborate? I'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact info */}
          <div className="flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-[#f0f0ff] mb-6">Let's build something great together</h3>
            <p className="text-[#a0a0c0] leading-relaxed mb-8">
              Whether you have a question, a project idea, or just want to say hi — my inbox is always open.
              I'll get back to you as soon as possible!
            </p>

            <div className="flex flex-col gap-5">
              {[
                { icon: Mail, label: 'Email', value: 'alex@example.com', href: 'mailto:alex@example.com' },
                { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567', href: 'tel:+15551234567' },
                { icon: MapPin, label: 'Location', value: 'San Francisco, CA', href: '#' },
              ].map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 bg-[#6c63ff]/20 rounded-xl flex items-center justify-center group-hover:bg-[#6c63ff]/30 transition-colors duration-200">
                    <Icon size={20} className="text-[#6c63ff]" />
                  </div>
                  <div>
                    <p className="text-[#a0a0c0] text-xs uppercase tracking-wider">{label}</p>
                    <p className="text-[#f0f0ff] font-medium">{value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-[#1e1e35] border border-[#6c63ff]/20 rounded-2xl p-8 card-glow">
            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-8">
                <div className="w-16 h-16 bg-[#6c63ff]/20 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle size={32} className="text-[#6c63ff]" />
                </div>
                <h3 className="text-xl font-bold text-[#f0f0ff] mb-2">Message Sent!</h3>
                <p className="text-[#a0a0c0]">Thanks for reaching out. I'll get back to you soon.</p>
                <button
                  onClick={() => { setIsSubmitted(false); setForm({ name: '', email: '', message: '' }); }}
                  className="mt-6 px-6 py-2 bg-[#6c63ff] hover:bg-[#5a52d5] text-white text-sm font-semibold rounded-lg transition-colors duration-200"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <label className="block text-[#a0a0c0] text-sm font-medium mb-2" htmlFor="name">
                    Your Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full bg-[#16162a] border border-[#6c63ff]/20 focus:border-[#6c63ff] outline-none rounded-xl px-4 py-3 text-[#f0f0ff] placeholder-[#a0a0c0]/50 transition-colors duration-200"
                  />
                </div>
                <div>
                  <label className="block text-[#a0a0c0] text-sm font-medium mb-2" htmlFor="email">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full bg-[#16162a] border border-[#6c63ff]/20 focus:border-[#6c63ff] outline-none rounded-xl px-4 py-3 text-[#f0f0ff] placeholder-[#a0a0c0]/50 transition-colors duration-200"
                  />
                </div>
                <div>
                  <label className="block text-[#a0a0c0] text-sm font-medium mb-2" htmlFor="message">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    className="w-full bg-[#16162a] border border-[#6c63ff]/20 focus:border-[#6c63ff] outline-none rounded-xl px-4 py-3 text-[#f0f0ff] placeholder-[#a0a0c0]/50 transition-colors duration-200 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-[#6c63ff] hover:bg-[#5a52d5] disabled:opacity-60 text-white font-semibold rounded-xl transition-all duration-200"
                >
                  {isLoading ? (
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
