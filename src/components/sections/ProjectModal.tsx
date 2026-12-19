import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Project } from '../../types/portfolio';
import { MonogramBadge } from '../common/MonogramBadge';
import {
  X,
  Github,
  ExternalLink,
  Play,
  CheckCircle,
  Code2,
  AlertCircle,
  Calendar,
  Layers,
} from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-emeraldLuxe-950/75 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 18 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="relative w-full max-w-4xl bg-white rounded-2xl border border-apricot-300/60 shadow-luxe-lg overflow-hidden z-10 max-h-[90vh] flex flex-col"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/95 border border-cream-300 text-emeraldLuxe-900 hover:bg-apricot-400 hover:text-white transition-colors shadow-sm"
            aria-label="Close dialog"
          >
            <X size={18} />
          </button>

          <div className="relative w-full h-56 sm:h-72 bg-emeraldLuxe-900 overflow-hidden shrink-0">
            {project.demoVideo && isPlayingVideo ? (
              <video
                src={project.demoVideo}
                controls
                autoPlay
                className="w-full h-full object-cover"
              />
            ) : (
              <>
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emeraldLuxe-950/70 via-transparent to-black/20" />

                {project.demoVideo && (
                  <button
                    onClick={() => setIsPlayingVideo(true)}
                    className="absolute inset-0 m-auto w-14 h-14 rounded-full btn-gold-sheen text-emeraldLuxe-950 flex items-center justify-center transition-transform hover:scale-105 z-10"
                    title="Play Video Demo"
                  >
                    <Play size={22} className="fill-current ml-0.5" />
                  </button>
                )}
              </>
            )}

            <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3.5 py-1.5 rounded-lg btn-gold-sheen text-white text-xs font-sans font-semibold">
              <Layers size={13} />
              <span>{project.category}</span>
            </div>
          </div>

          <div className="p-6 sm:p-8 overflow-y-auto space-y-6 bg-white">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                <h3 className="font-serif text-3xl font-normal text-charcoal-900">
                  {project.title}
                </h3>
                {project.date && (
                  <div className="flex items-center gap-1.5 text-xs font-mono text-emeraldLuxe-800 bg-cream-150 border border-cream-300 px-3 py-1 rounded-full">
                    <Calendar size={12} className="text-apricot-600" />
                    <span>{project.date}</span>
                  </div>
                )}
              </div>
              <p className="font-sans text-sm sm:text-base text-charcoal-600 leading-relaxed">
                {project.tagline}
              </p>
            </div>

            <MonogramBadge withRule tone="emerald" />

            <div className="p-5 rounded-xl bg-cream-150 border border-cream-300/80">
              <div className="flex items-center gap-2 text-emeraldLuxe-900 font-serif text-xl font-medium mb-2">
                <AlertCircle size={18} className="text-apricot-600" />
                <span>Challenge & Problem Statement</span>
              </div>
              <p className="font-sans text-xs sm:text-sm text-charcoal-600 leading-relaxed">
                {project.problemStatement}
              </p>
            </div>

            <div>
              <h4 className="font-serif text-xl font-medium text-charcoal-900 mb-3 flex items-center gap-2">
                <Code2 size={18} className="text-apricot-600" />
                <span>Key Architectural Features</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.keyFeatures.map((feat, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-cream-100 border border-cream-200"
                  >
                    <CheckCircle size={15} className="text-emeraldLuxe-700 shrink-0 mt-0.5" />
                    <span className="font-sans text-xs sm:text-sm text-charcoal-700">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-sans text-xs font-semibold text-apricot-600 uppercase tracking-[0.2em] mb-2.5">
                Technologies Employed
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg bg-emeraldLuxe-800 text-apricot-200 font-mono text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-cream-200 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emeraldLuxe-800 hover:bg-emeraldLuxe-900 text-white text-xs font-sans font-semibold tracking-wider uppercase transition-colors"
                  >
                    <Github size={15} />
                    <span>View Repository</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-lg btn-gold-sheen text-emeraldLuxe-950 text-xs font-sans font-bold tracking-wider uppercase"
                  >
                    <ExternalLink size={15} />
                    <span>Live Demonstration</span>
                  </a>
                )}
              </div>

              <button
                onClick={onClose}
                className="font-mono text-xs text-charcoal-500 hover:text-emeraldLuxe-800 uppercase tracking-widest"
              >
                Close [Esc]
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
