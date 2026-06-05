import { useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import clsx from 'clsx';
import { projects } from '@/lib/data';
import type { Project } from '@/types';

type FilterType = 'all' | 'featured';

export default function Projects() {
  const [filter, setFilter] = useState<FilterType>('all');

  const filtered = filter === 'featured'
    ? projects.filter((p) => p.featured)
    : projects;

  return (
    <section id="projects" className="py-24 px-6 bg-[#0f0f1a]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-[#6c63ff] text-sm font-semibold uppercase tracking-widest">Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-[#a0a0c0] mt-4 max-w-xl mx-auto">
            A curated collection of projects I've built, from side experiments to production applications.
          </p>
        </div>

        <div className="flex justify-center gap-3 mb-12">
          {(['all', 'featured'] as FilterType[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={clsx(
                'px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 capitalize',
                filter === f
                  ? 'bg-[#6c63ff] text-white'
                  : 'bg-[#16162a] text-[#a0a0c0] hover:text-white border border-[#6c63ff]/20'
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

type ProjectCardProps = { project: Project };

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="bg-[#16162a] border border-[#6c63ff]/20 rounded-2xl overflow-hidden group hover:border-[#6c63ff]/50 hover:-translate-y-1 transition-all duration-300 card-glow flex flex-col">
      <div className="relative overflow-hidden h-48">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#16162a] to-transparent opacity-60" />
        {project.featured && (
          <div className="absolute top-3 right-3 bg-[#6c63ff] text-white text-xs font-semibold px-3 py-1 rounded-full">
            Featured
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-bold text-[#f0f0ff] mb-2">{project.title}</h3>
        <p className="text-[#a0a0c0] text-sm leading-relaxed mb-4 flex-1">{project.description}</p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-[#6c63ff]/15 text-[#6c63ff] text-xs font-medium rounded-full border border-[#6c63ff]/20"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-[#6c63ff] hover:bg-[#5a52d5] text-white text-sm font-medium rounded-lg transition-colors duration-200"
            >
              <ExternalLink size={14} />
              Live Demo
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-[#1e1e35] hover:bg-[#2a2a45] text-[#a0a0c0] hover:text-white text-sm font-medium rounded-lg transition-colors duration-200 border border-[#6c63ff]/20"
            >
              <Github size={14} />
              Source
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
