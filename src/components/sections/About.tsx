import { Code2, Lightbulb, Users, Zap } from 'lucide-react';

const stats = [
  { label: 'Years Experience', value: '6+' },
  { label: 'Projects Completed', value: '50+' },
  { label: 'Happy Clients', value: '30+' },
  { label: 'GitHub Stars', value: '2K+' },
];

const values = [
  {
    icon: Code2,
    title: 'Clean Code',
    description: 'I write maintainable, well-documented code that scales.',
  },
  {
    icon: Lightbulb,
    title: 'Creative Solutions',
    description: 'I approach complex problems with innovative thinking.',
  },
  {
    icon: Users,
    title: 'Team Player',
    description: 'Collaboration and communication are at my core.',
  },
  {
    icon: Zap,
    title: 'Fast Delivery',
    description: 'High-quality results delivered on time, every time.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-[#16162a]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[#6c63ff] text-sm font-semibold uppercase tracking-widest">About Me</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2">
            Who I <span className="gradient-text">Am</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <p className="text-[#a0a0c0] text-lg leading-relaxed mb-6">
              I'm a passionate full stack developer with over 6 years of experience building
              scalable web applications and digital products. My journey started with a curiosity
              about how things work on the internet, and it has grown into a career I love.
            </p>
            <p className="text-[#a0a0c0] text-lg leading-relaxed mb-8">
              I specialize in React, TypeScript, and Node.js, but I'm always eager to explore new
              technologies. When I'm not coding, you'll find me contributing to open source,
              writing technical articles, or hiking in the mountains.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Name', value: 'Alex Johnson' },
                { label: 'Location', value: 'San Francisco, CA' },
                { label: 'Email', value: 'alex@example.com' },
                { label: 'Availability', value: 'Open to offers' },
              ].map(({ label, value }) => (
                <div key={label}>
                  <span className="text-[#6c63ff] text-xs font-semibold uppercase tracking-wider">{label}</span>
                  <p className="text-[#f0f0ff] font-medium mt-1">{value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map(({ label, value }) => (
              <div
                key={label}
                className="bg-[#1e1e35] border border-[#6c63ff]/20 rounded-2xl p-6 text-center card-glow"
              >
                <p className="text-4xl font-extrabold gradient-text mb-2">{value}</p>
                <p className="text-[#a0a0c0] text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="bg-[#1e1e35] border border-[#6c63ff]/20 rounded-2xl p-6 hover:border-[#6c63ff]/50 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-[#6c63ff]/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#6c63ff]/30 transition-colors duration-300">
                <Icon size={24} className="text-[#6c63ff]" />
              </div>
              <h3 className="text-[#f0f0ff] font-semibold mb-2">{title}</h3>
              <p className="text-[#a0a0c0] text-sm">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
