import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { DiagramVisual } from './DiagramVisuals';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  onNavigate,
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate('next');
      if (e.key === 'ArrowLeft') onNavigate('prev');
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#121316]/65 backdrop-blur-xs p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[960px] max-h-[90vh] overflow-y-auto bg-[#F6F6F3] text-[#121316] rounded-xl border border-[#DEDED8] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar inside modal */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 md:px-8 py-4 bg-[#F6F6F3]/95 backdrop-blur-xs border-b border-[#DEDED8]">
          <div className="flex items-center gap-2 text-xs font-mono text-[#52555E] tabular-nums min-w-0">
            <span>{project.index}.</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{project.categoryLabel}</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="hidden sm:inline truncate">{project.context}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('prev')}
              className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#DEDED8] bg-white text-[#121316] hover:border-[#121316] transition-colors"
              aria-label="Previous project"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('next')}
              className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#DEDED8] bg-white text-[#121316] hover:border-[#121316] transition-colors"
              aria-label="Next project"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="ml-1 inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#121316] text-white hover:bg-[#1D4ED8] transition-colors"
              aria-label="Close case study"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Media header */}
        <div className="aspect-[16/9] max-h-[360px] w-full overflow-hidden bg-[#EAEAE4] border-b border-[#DEDED8]">
          {project.image && !imgError ? (
            <img
              src={project.image}
              alt={project.imageAlt ?? project.title}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : project.diagramType ? (
            <DiagramVisual type={project.diagramType} />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-[#E4E4DD] text-[#52555E] text-sm font-medium">
              {project.title}
            </div>
          )}
        </div>

        {/* Content body */}
        <div className="px-6 md:px-10 py-8 md:py-10 space-y-8">
          <div className="space-y-3">
            <h2
              id="case-study-title"
              className="font-display text-2xl md:text-4xl font-semibold tracking-tight text-[#121316]"
            >
              {project.title}
            </h2>
            <p className="text-base md:text-lg text-[#52555E] leading-relaxed max-w-2xl">
              {project.summary}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#52555E]">
              {project.stack.map((tool, i) => (
                <React.Fragment key={tool}>
                  {i > 0 && <span aria-hidden="true">·</span>}
                  <span>{tool}</span>
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-6 border-t border-[#DEDED8]">
            <div className="md:col-span-5 space-y-2">
              <h3 className="text-xs font-mono text-[#6E717B] tracking-wide">
                Problem Framing
              </h3>
              <p className="text-sm text-[#121316] leading-relaxed">
                {project.challenge}
              </p>
            </div>
            <div className="md:col-span-7 space-y-3">
              <h3 className="text-xs font-mono text-[#6E717B] tracking-wide">
                Analytical Approach
              </h3>
              <ul className="space-y-2.5 text-sm text-[#121316] leading-relaxed">
                {project.approach.map((step, idx) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="font-mono text-xs text-[#1D4ED8] mt-1 tabular-nums shrink-0">
                      0{idx + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Outcomes (only if present) + outbound links */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-6 border-t border-[#DEDED8] items-start">
            {project.outcomes && project.outcomes.length > 0 ? (
              <div className="md:col-span-7 space-y-2.5">
                <h3 className="text-xs font-mono text-[#6E717B] tracking-wide">
                  Details
                </h3>
                <ul className="space-y-2 text-sm text-[#52555E] leading-relaxed">
                  {project.outcomes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="text-[#1D4ED8] mt-0.5">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            <div
              className={`${
                project.outcomes && project.outcomes.length > 0 ? 'md:col-span-5' : 'md:col-span-12'
              } flex flex-col gap-2.5`}
            >
              <h3 className="text-xs font-mono text-[#6E717B] tracking-wide mb-0.5">
                Links
              </h3>
              <div
                className={`${
                  project.outcomes && project.outcomes.length > 0
                    ? 'flex flex-col gap-2.5'
                    : 'flex flex-wrap gap-3'
                }`}
              >
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between gap-3 px-4 py-2.5 text-sm font-medium rounded-md border border-[#DEDED8] bg-white text-[#121316] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
