import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { projectsData } from '../../data/portfolioData';
import { Project } from '../../types/portfolio';
import { SectionHeading } from '../common/SectionHeading';
import { EditorialCard } from '../common/EditorialCard';
import { ProjectModal } from './ProjectModal';
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react';

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const categories = ['All', 'Full Stack', 'AI / ML'];

  const filteredProjects =
    activeFilter === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === activeFilter);

  // Architectural process columns matching Slide 8 ("PLAN / DESIGN / START")
  const engineeringProcess = [
    {
      step: 'PLAN',
      desc: 'Analyze real-world bottlenecks across student campuses, alumni networks, and local hiring ecosystems.',
    },
    {
      step: 'DESIGN',
      desc: 'Structure clean relational schemas, intuitive workflows, and uncluttered human-centric interfaces.',
    },
    {
      step: 'BUILD',
      desc: 'Engineer production-ready codebases in Python, Django, React, TypeScript, and Generative AI pipelines.',
    },
  ];

  return (
    <section
      id="projects"
      className="relative py-24 bg-canvas-100 border-b border-canvas-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="04"
          eyebrow="PORTFOLIO SHOWCASE"
          title="ONE OF OUR LATEST PROJECTS"
          subtitle="Full-stack web platforms and intelligent applications built to resolve practical institutional and community challenges."
        />

        {/* 3-Column Architectural Process Strip (Directly inspired by Slide 8) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          {engineeringProcess.map((col, idx) => (
            <div
              key={col.step}
              className="bg-canvas-50 border border-canvas-300 p-6 flex items-start gap-4 shadow-editorial-sm"
            >
              <span className="font-mono text-xs font-bold px-2 py-1 bg-olive-500 text-white shrink-0">
                0{idx + 1}
              </span>
              <div>
                <h3 className="font-serif text-base font-bold tracking-[0.18em] text-ink-900 uppercase">
                  {col.step}
                </h3>
                <p className="font-sans text-xs text-ink-500 mt-1.5 leading-relaxed">
                  {col.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 font-sans text-xs tracking-[0.2em] uppercase transition-all border ${
                activeFilter === cat
                  ? 'bg-olive-500 border-olive-500 text-white font-semibold shadow-olive-sm'
                  : 'bg-canvas-50 border-canvas-300 text-ink-700 hover:border-olive-500 hover:text-olive-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Editorial Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              className="flex"
            >
              <EditorialCard
                accentPosition="left"
                className="flex flex-col justify-between overflow-hidden group/card w-full h-full cursor-pointer pl-1.5"
              >
                <div>
                  {/* Image Header with Angled Olive Tag */}
                  <div
                    onClick={() => setSelectedProject(project)}
                    className="relative w-full h-52 bg-canvas-200 overflow-hidden"
                  >
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-ink-950/15 group-hover/card:bg-olive-900/30 transition-colors" />

                    <div className="absolute top-3 left-3 px-3 py-1 bg-canvas-50/95 border border-canvas-300 text-olive-700 font-mono text-[10px] tracking-[0.18em] uppercase font-semibold">
                      {project.category}
                    </div>

                    {project.date && (
                      <div className="absolute bottom-3 right-3 px-2.5 py-1 bg-olive-600/95 text-white font-mono text-[10px] tracking-wider">
                        {project.date}
                      </div>
                    )}
                  </div>

                  {/* Content Body */}
                  <div className="p-6" onClick={() => setSelectedProject(project)}>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-ink-900 uppercase tracking-wide group-hover/card:text-olive-700 transition-colors line-clamp-1 mb-2">
                      {project.title}
                    </h3>

                    <p className="font-sans text-xs sm:text-sm text-ink-500 leading-relaxed line-clamp-2 mb-5">
                      {project.tagline}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 bg-canvas-150 border border-canvas-300 text-ink-700 font-mono text-[11px]"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="px-2 py-0.5 text-[10px] font-mono text-ink-400">
                          +{project.technologies.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="px-6 pb-5 pt-4 border-t border-canvas-300 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="p-2 bg-canvas-100 border border-canvas-300 text-ink-600 hover:border-olive-500 hover:text-olive-700 transition-colors"
                        title="GitHub Repository"
                      >
                        <Github size={15} />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="p-2 bg-canvas-100 border border-canvas-300 text-ink-600 hover:border-olive-500 hover:text-olive-700 transition-colors"
                        title="Live Demonstration"
                      >
                        <ExternalLink size={15} />
                      </a>
                    )}
                  </div>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="flex items-center gap-1.5 font-sans text-xs font-bold tracking-[0.18em] text-olive-600 hover:text-olive-800 uppercase group/btn"
                  >
                    <span>View Case</span>
                    <ArrowUpRight
                      size={14}
                      className="transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform"
                    />
                  </button>
                </div>
              </EditorialCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};
