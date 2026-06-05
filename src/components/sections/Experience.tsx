import { Briefcase, CheckCircle } from 'lucide-react';
import { experiences } from '@/lib/data';

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-[#0f0f1a]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[#6c63ff] text-sm font-semibold uppercase tracking-widest">Career</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-[#a0a0c0] mt-4 max-w-xl mx-auto">
            A timeline of roles where I've contributed, learned, and grown.
          </p>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#6c63ff] via-[#6c63ff]/50 to-transparent" />

          <div className="flex flex-col gap-10">
            {experiences.map((exp, index) => (
              <div key={exp.id} className="relative pl-16">
                {/* Timeline dot */}
                <div className="absolute left-3 top-6 w-6 h-6 rounded-full bg-[#6c63ff] border-4 border-[#0f0f1a] flex items-center justify-center">
                  <Briefcase size={10} className="text-white" />
                </div>

                <div className="bg-[#16162a] border border-[#6c63ff]/20 rounded-2xl p-6 hover:border-[#6c63ff]/40 transition-all duration-300 card-glow">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-[#f0f0ff]">{exp.role}</h3>
                      <p className="text-[#6c63ff] font-semibold">{exp.company}</p>
                    </div>
                    <span className="inline-flex items-center px-4 py-1.5 bg-[#6c63ff]/15 text-[#a0a0c0] text-sm rounded-full border border-[#6c63ff]/20 whitespace-nowrap">
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-[#a0a0c0] mb-4 leading-relaxed">{exp.description}</p>

                  <ul className="flex flex-col gap-2">
                    {exp.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-[#a0a0c0]">
                        <CheckCircle size={16} className="text-[#6c63ff] mt-0.5 flex-shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
