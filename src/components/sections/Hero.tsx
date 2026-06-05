import { Github, Linkedin, Download, ArrowDown } from 'lucide-react';

export default function Hero() {
  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center hero-gradient overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#6c63ff]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-[#ff6584]/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-20 flex flex-col lg:flex-row items-center gap-16">
        {/* Text Content */}
        <div className="flex-1 text-center lg:text-left animate-fadeInUp">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#6c63ff]/20 border border-[#6c63ff]/30 rounded-full text-[#6c63ff] text-sm font-medium mb-6">
            <span className="w-2 h-2 bg-[#6c63ff] rounded-full animate-pulse" />
            Available for work
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            Hi, I'm{' '}
            <span className="gradient-text">Alex</span>
            <br />
            Johnson
          </h1>

          <p className="text-xl text-[#a0a0c0] max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
            A passionate <span className="text-[#f0f0ff] font-medium">Full Stack Developer</span> crafting
            beautiful, performant web experiences with modern technologies.
          </p>

          <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-10">
            <button
              onClick={() => handleScroll('projects')}
              className="px-8 py-3 bg-[#6c63ff] hover:bg-[#5a52d5] text-white font-semibold rounded-xl transition-all duration-200 hover:scale-105"
            >
              View My Work
            </button>
            <button
              onClick={() => handleScroll('contact')}
              className="px-8 py-3 bg-transparent border border-[#6c63ff] text-[#6c63ff] hover:bg-[#6c63ff]/10 font-semibold rounded-xl transition-all duration-200"
            >
              Get In Touch
            </button>
          </div>

          <div className="flex items-center gap-6 justify-center lg:justify-start">
            {[
              { icon: Github, href: 'https://github.com', label: 'GitHub' },
              { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
              { icon: Download, href: '#', label: 'Download Resume' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#a0a0c0] hover:text-[#6c63ff] transition-colors duration-200 text-sm"
              >
                <Icon size={18} />
                {label}
              </a>
            ))}
          </div>
        </div>

        {/* Avatar */}
        <div className="flex-shrink-0 animate-float">
          <div className="relative w-72 h-72 md:w-80 md:h-80">
            <div className="absolute inset-0 bg-gradient-to-br from-[#6c63ff] to-[#ff6584] rounded-full opacity-20 blur-2xl scale-110" />
            <div className="relative w-full h-full rounded-full bg-gradient-to-br from-[#6c63ff]/30 to-[#ff6584]/30 border-2 border-[#6c63ff]/40 flex items-center justify-center overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80"
                alt="Alex Johnson"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating badges */}
            <div className="absolute -bottom-2 -left-4 bg-[#16162a] border border-[#6c63ff]/30 rounded-xl px-4 py-2 card-glow">
              <span className="text-xs text-[#a0a0c0]">Experience</span>
              <p className="text-lg font-bold text-[#6c63ff]">6+ Years</p>
            </div>
            <div className="absolute -top-2 -right-4 bg-[#16162a] border border-[#6c63ff]/30 rounded-xl px-4 py-2 card-glow">
              <span className="text-xs text-[#a0a0c0]">Projects</span>
              <p className="text-lg font-bold text-[#6c63ff]">50+</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => handleScroll('about')}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#a0a0c0] hover:text-[#6c63ff] transition-colors duration-200 animate-bounce"
      >
        <span className="text-xs">Scroll Down</span>
        <ArrowDown size={16} />
      </button>
    </section>
  );
}
