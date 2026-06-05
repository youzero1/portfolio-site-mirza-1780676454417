import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import clsx from 'clsx';
import { navItems } from '@/lib/data';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = ['home', 'about', 'projects', 'skills', 'experience', 'contact'];
      for (const section of sections.reverse()) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMenuOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={clsx(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-[#0f0f1a]/90 backdrop-blur-md border-b border-[#6c63ff]/20 shadow-lg'
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <button
          onClick={() => handleNavClick('#home')}
          className="text-2xl font-bold gradient-text"
        >
          Alex.dev
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => handleNavClick(item.href)}
              className={clsx(
                'text-sm font-medium transition-colors duration-200 relative group',
                activeSection === item.href.replace('#', '')
                  ? 'text-[#6c63ff]'
                  : 'text-[#a0a0c0] hover:text-[#f0f0ff]'
              )}
            >
              {item.label}
              <span
                className={clsx(
                  'absolute -bottom-1 left-0 h-0.5 bg-[#6c63ff] transition-all duration-200',
                  activeSection === item.href.replace('#', '') ? 'w-full' : 'w-0 group-hover:w-full'
                )}
              />
            </button>
          ))}
        </nav>

        <button
          onClick={() => handleNavClick('#contact')}
          className="hidden md:block px-5 py-2 bg-[#6c63ff] hover:bg-[#5a52d5] text-white text-sm font-semibold rounded-lg transition-colors duration-200"
        >
          Hire Me
        </button>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-[#a0a0c0] hover:text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#16162a] border-t border-[#6c63ff]/20 px-6 py-4 flex flex-col gap-4">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => handleNavClick(item.href)}
              className={clsx(
                'text-left text-sm font-medium py-2 transition-colors duration-200',
                activeSection === item.href.replace('#', '')
                  ? 'text-[#6c63ff]'
                  : 'text-[#a0a0c0] hover:text-[#f0f0ff]'
              )}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('#contact')}
            className="mt-2 px-5 py-2 bg-[#6c63ff] hover:bg-[#5a52d5] text-white text-sm font-semibold rounded-lg transition-colors duration-200 text-center"
          >
            Hire Me
          </button>
        </div>
      )}
    </header>
  );
}
