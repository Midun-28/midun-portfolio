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
        {/* Soft Backdrop Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-ink-950/65 backdrop-blur-sm"
        />

        {/* Modal Editorial Sheet */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 18 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="relative w-full max-w-4xl bg-canvas-50 border border-canvas-300 shadow-editorial-lg overflow-hidden z-10 max-h-[90vh] flex flex-col"
        >
          {/* Solid Olive Top Header Strip */}
          <div className="h-2 bg-olive-500 w-full shrink-0" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 z-20 p-2 bg-canvas-50/95 border border-canvas-300 text-ink-800 hover:bg-olive-500 hover:text-white hover:border-olive-500 transition-colors shadow-editorial-sm"
            aria-label="Close dialog"
          >
            <X size={18} />
          </button>

          {/* Header Image / Video */}
          <div className="relative w-full h-56 sm:h-72 bg-canvas-200 overflow-hidden shrink-0">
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
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/55 via-transparent to-transparent" />

                {project.demoVideo && (
                  <button
                    onClick={() => setIsPlayingVideo(true)}
                    className="absolute inset-0 m-auto w-14 h-14 bg-olive-500 hover:bg-olive-600 text-white flex items-center justify-center shadow-olive-sm transition-transform hover:scale-105 z-10"
                    title="Play Video Demo"
                  >
                    <Play size={22} className="fill-current ml-0.5" />
                  </button>
                )}
              </>
            )}

            <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-1 bg-canvas-50/95 border border-canvas-300 text-olive-700 text-[11px] font-mono uppercase tracking-wider font-semibold">
              <Layers size={12} />
              <span>{project.category}</span>
            </div>
          </div>

          {/* Scrollable Editorial Body */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6 bg-canvas-50">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ink-900 uppercase tracking-wide">
                  {project.title}
                </h3>
                {project.date && (
                  <div className="flex items-center gap-1.5 text-xs font-mono text-olive-700 bg-olive-50 border border-olive-200 px-2.5 py-1">
                    <Calendar size={12} />
                    <span>{project.date}</span>
                  </div>
                )}
              </div>
              <p className="font-sans text-sm sm:text-base text-ink-600 leading-relaxed">
                {project.tagline}
              </p>
            </div>

            <MonogramBadge withRule tone="olive" className="my-2" />

            {/* Problem Statement */}
            <div className="p-5 bg-canvas-100 border-l-4 border-olive-500">
              <div className="flex items-center gap-2 text-ink-900 font-serif font-bold text-sm sm:text-base uppercase tracking-wider mb-2">
                <AlertCircle size={17} className="text-olive-600" />
                <span>Challenge & Problem Statement</span>
              </div>
              <p className="font-sans text-xs sm:text-sm text-ink-600 leading-relaxed">
                {project.problemStatement}
              </p>
            </div>

            {/* Key Architectural Features */}
            <div>
              <h4 className="font-serif text-base font-bold text-ink-900 uppercase tracking-wider mb-3 flex items-center gap-2">
                <Code2 size={17} className="text-olive-600" />
                <span>Key Architectural Features</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.keyFeatures.map((feat, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3 bg-canvas-100 border border-canvas-300"
                  >
                    <CheckCircle size={15} className="text-olive-600 shrink-0 mt-0.5" />
                    <span className="font-sans text-xs sm:text-sm text-ink-700">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technologies Stack Tags */}
            <div>
              <h4 className="font-mono text-[11px] text-ink-500 uppercase tracking-[0.22em] mb-2.5">
                Technologies Employed
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-canvas-150 border border-canvas-300 text-ink-800 font-mono text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer Action Links */}
            <div className="pt-5 border-t border-canvas-300 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 border border-ink-900 text-ink-900 hover:bg-ink-900 hover:text-white text-xs font-sans font-semibold tracking-[0.16em] uppercase transition-colors"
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
                    className="flex items-center gap-2 px-5 py-2.5 bg-olive-500 hover:bg-olive-600 text-white text-xs font-sans font-semibold tracking-[0.16em] uppercase transition-colors shadow-olive-sm"
                  >
                    <ExternalLink size={15} />
                    <span>Live Demonstration</span>
                  </a>
                )}
              </div>

              <button
                onClick={onClose}
                className="font-mono text-xs text-ink-500 hover:text-ink-900 uppercase tracking-widest"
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
