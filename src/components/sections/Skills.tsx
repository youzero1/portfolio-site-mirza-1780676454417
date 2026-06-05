import { useState } from 'react';
import clsx from 'clsx';
import { skills } from '@/lib/data';
import type { Skill } from '@/types';

type Category = 'all' | 'frontend' | 'backend' | 'tools' | 'design';

const categories: Category[] = ['all', 'frontend', 'backend', 'tools', 'design'];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');

  const filtered = activeCategory === 'all'
    ? skills
    : skills.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="py-24 px-6 bg-[#16162a]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-[#6c63ff] text-sm font-semibold uppercase tracking-widest">Expertise</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-[#a0a0c0] mt-4 max-w-xl mx-auto">
            Technologies and tools I use to bring ideas to life.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={clsx(
                'px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 capitalize',
                activeCategory === cat
                  ? 'bg-[#6c63ff] text-white'
                  : 'bg-[#1e1e35] text-[#a0a0c0] hover:text-white border border-[#6c63ff]/20'
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {filtered.map((skill) => (
            <SkillBar key={skill.name} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
}

type SkillBarProps = { skill: Skill };

function SkillBar({ skill }: SkillBarProps) {
  return (
    <div className="bg-[#1e1e35] border border-[#6c63ff]/20 rounded-2xl p-5 hover:border-[#6c63ff]/40 transition-all duration-300">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[#f0f0ff] font-semibold">{skill.name}</span>
        <span className="text-[#6c63ff] text-sm font-bold">{skill.level}%</span>
      </div>
      <div className="w-full bg-[#0f0f1a] rounded-full h-2">
        <div
          className="h-2 rounded-full bg-gradient-to-r from-[#6c63ff] to-[#ff6584] transition-all duration-700"
          style={{ width: `${skill.level}%` }}
        />
      </div>
      <div className="mt-2">
        <span
          className={clsx(
            'text-xs font-medium px-2 py-0.5 rounded-full capitalize',
            skill.category === 'frontend' && 'bg-blue-500/20 text-blue-400',
            skill.category === 'backend' && 'bg-green-500/20 text-green-400',
            skill.category === 'tools' && 'bg-orange-500/20 text-orange-400',
            skill.category === 'design' && 'bg-pink-500/20 text-pink-400'
          )}
        >
          {skill.category}
        </span>
      </div>
    </div>
  );
}
