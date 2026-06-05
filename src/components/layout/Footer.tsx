import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#16162a] border-t border-[#6c63ff]/20 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="text-2xl font-bold gradient-text">Alex.dev</span>
          <p className="text-[#a0a0c0] text-sm mt-1">Building digital experiences that matter.</p>
        </div>

        <div className="flex items-center gap-4">
          {[
            { icon: Github, href: 'https://github.com', label: 'GitHub' },
            { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
            { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
            { icon: Mail, href: 'mailto:alex@example.com', label: 'Email' },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-[#1e1e35] hover:bg-[#6c63ff] flex items-center justify-center text-[#a0a0c0] hover:text-white transition-all duration-200"
              aria-label={label}
            >
              <Icon size={18} />
            </a>
          ))}
        </div>

        <p className="text-[#a0a0c0] text-sm">
          © {new Date().getFullYear()} Alex Johnson. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
