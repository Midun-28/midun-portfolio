import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { projectsData } from '../../data/portfolioData';
import { Project } from '../../types/portfolio';
import { ProjectModal } from './ProjectModal';
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Github,
  ExternalLink,
} from 'lucide-react';

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const categories = ['All', 'Full Stack', 'AI / ML'];

  const filteredProjects =
    activeFilter === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === activeFilter);

  const cycleFilter = (dir: 'prev' | 'next') => {
    const currentIdx = categories.indexOf(activeFilter);
    const nextIdx =
      dir === 'next'
        ? (currentIdx + 1) % categories.length
        : (currentIdx - 1 + categories.length) % categories.length;
    setActiveFilter(categories[nextIdx]);
  };

  return (
    <section
      id="projects"
      className="relative py-24 bg-emerald-satin text-white overflow-hidden"
    >
      {/* Subtle Ambient Gold Bokeh Lights matching Screenshot 3 */}
      <div className="absolute top-28 right-1/4 w-2.5 h-2.5 rounded-full bg-apricot-300/75 pointer-events-none animate-bokeh-float" />
      <div
        className="absolute top-36 right-[23%] w-4 h-4 rounded-full bg-apricot-300/25 pointer-events-none animate-bokeh-float"
        style={{ animationDelay: '1.8s', animationDuration: '7s' }}
      />
      <div
        className="hidden sm:block absolute bottom-24 left-12 w-3 h-3 rounded-full bg-apricot-300/45 pointer-events-none animate-bokeh-float"
        style={{ animationDelay: '0.9s', animationDuration: '6s' }}
      />
      <div
        className="absolute top-0 left-1/3 w-[560px] h-[360px] rounded-full blur-[130px] pointer-events-none animate-satin-pulse"
        style={{ background: 'radial-gradient(circle, rgba(242,184,107,0.16) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ============================================================== */}
        {/* HEADER MATCHING SCREENSHOT 3 ("Majlis Flavours")               */}
        {/* ============================================================== */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/15 mb-10">
          <div className="max-w-2xl">
            <p className="text-[11px] font-sans font-semibold tracking-[0.22em] text-apricot-300 uppercase mb-2">
              DISCOVER MY DIGITAL CREATIONS
            </p>
            <h2 className="font-serif font-normal text-4xl sm:text-5xl text-white leading-[1.1] mb-4">
              Signature Projects
            </h2>
            <p className="font-sans text-sm sm:text-base text-emeraldLuxe-100/90 font-light leading-relaxed">
              From multilingual AI campus assistants and institutional alumni ecosystems to
              hyperlocal workforce platforms engineered with clean full-stack architecture.
            </p>
          </div>

          {/* Right Square Carousel/Filter Controls matching Screenshot 3 */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="flex items-center gap-1.5 mr-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-3.5 py-2 rounded-lg font-sans text-xs font-semibold transition-all ${
                    activeFilter === cat
                      ? 'btn-gold-sheen text-emeraldLuxe-950'
                      : 'bg-white/10 text-white/85 hover:bg-white/20'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <button
              onClick={() => cycleFilter('prev')}
              className="w-10 h-10 rounded-lg bg-white text-emeraldLuxe-950 hover:bg-cream-150 flex items-center justify-center shadow-sm transition-colors"
              aria-label="Previous filter"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => cycleFilter('next')}
              className="w-10 h-10 rounded-lg btn-gold-sheen text-white flex items-center justify-center transition-all"
              aria-label="Next filter"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* ============================================================== */}
        {/* PROJECT SHOWCASE CARDS MATCHING SCREENSHOT 3 CARDS             */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-luxe-lg flex flex-col justify-between cursor-pointer card-gloss-shine hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                {/* Upper Dark Emerald Frame around Thumbnail (Screenshot 3 style) */}
                <div
                  onClick={() => setSelectedProject(project)}
                  className="relative h-60 bg-emeraldLuxe-900 overflow-hidden"
                >
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emeraldLuxe-950/60 via-transparent to-black/20" />

                  {/* Frosted Apricot-Gold Pill Tag (Exact match to "Majlis Special" pill in Screenshot 3!) */}
                  <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-lg btn-gold-sheen text-white font-sans font-semibold text-xs tracking-wide">
                    {project.category}
                  </div>

                  {project.date && (
                    <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-emeraldLuxe-950/80 backdrop-blur-sm border border-apricot-300/35 text-apricot-200 font-mono text-[10px]">
                      {project.date}
                    </div>
                  )}
                </div>

                {/* Clean White Lower Card Body matching Screenshot 3 */}
                <div className="p-6 pb-4" onClick={() => setSelectedProject(project)}>
                  <h3 className="font-serif text-2xl font-normal text-charcoal-900 group-hover:text-emeraldLuxe-800 transition-colors line-clamp-1 mb-2">
                    {project.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-charcoal-600 leading-relaxed line-clamp-2 mb-4">
                    {project.tagline}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-cream-150 border border-cream-200 text-emeraldLuxe-800 font-sans text-[11px] font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Bottom Bar */}
              <div className="px-6 py-4 border-t border-cream-200 flex items-center justify-between bg-cream-100/50">
                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="p-2 rounded-lg bg-white border border-cream-300 text-emeraldLuxe-800 hover:bg-emeraldLuxe-800 hover:text-white transition-colors"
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
                      className="p-2 rounded-lg bg-white border border-cream-300 text-emeraldLuxe-800 hover:bg-emeraldLuxe-800 hover:text-white transition-colors"
                      title="Live Demonstration"
                    >
                      <ExternalLink size={15} />
                    </a>
                  )}
                </div>

                <button
                  onClick={() => setSelectedProject(project)}
                  className="flex items-center gap-1.5 font-sans text-xs font-bold text-apricot-600 hover:text-emeraldLuxe-800 uppercase tracking-wider"
                >
                  <span>Explore</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Interactive Detail Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};
