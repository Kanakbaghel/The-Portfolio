import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { DiagramVisual } from './DiagramVisuals';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  forceStandardSpan?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onSelect,
  forceStandardSpan = false,
}) => {
  const [imgError, setImgError] = useState(false);
  const isWide = !forceStandardSpan && project.span === 'wide';

  return (
    <article
      className={`group flex flex-col bg-white rounded-xl border border-[#DEDED8] overflow-hidden transition-all duration-200 hover:border-[#1D4ED8]/50 ${
        isWide ? 'lg:col-span-2' : 'lg:col-span-1'
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="w-full h-full flex flex-col text-left cursor-pointer"
        aria-label={`View case study: ${project.title}`}
      >
        {/* Media frame */}
        <div
          className={`relative w-full overflow-hidden bg-[#EAEAE4] border-b border-[#EAEAE4] ${
            isWide ? 'aspect-[16/9] lg:aspect-[21/10]' : 'aspect-[4/3]'
          }`}
        >
          {project.image && !imgError ? (
            <img
              src={project.image}
              alt={project.imageAlt ?? project.title}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          ) : project.diagramType ? (
            <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.02]">
              <DiagramVisual type={project.diagramType} />
            </div>
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-[#E7E7E0] p-6">
              <span className="font-display text-lg font-medium text-[#52555E]">
                {project.title}
              </span>
            </div>
          )}
        </div>

        {/* Clean editorial metadata & title (zero pills) */}
        <div className="flex flex-col flex-1 justify-between p-6 md:p-7 gap-5">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-mono text-[#6E717B] tabular-nums">
                <span>{project.index}.</span>
                <span aria-hidden="true">·</span>
                <span>{project.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{project.year}</span>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#6E717B] group-hover:text-[#1D4ED8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
            </div>

            <h3 className="font-display text-xl md:text-2xl font-semibold tracking-tight text-[#121316] group-hover:text-[#1D4ED8] transition-colors">
              {project.title}
            </h3>

            <p className="text-sm text-[#52555E] leading-relaxed max-w-xl">
              {project.subtitle}
            </p>
          </div>

          <div className="pt-4 border-t border-[#EFEFEA] flex flex-wrap items-center justify-between gap-3 text-xs text-[#6E717B]">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono">
              {project.stack.slice(0, 3).map((item, idx) => (
                <React.Fragment key={item}>
                  {idx > 0 && <span aria-hidden="true">/</span>}
                  <span>{item}</span>
                </React.Fragment>
              ))}
            </div>
            <span className="font-medium text-[#121316] group-hover:text-[#1D4ED8] transition-colors whitespace-nowrap">
              Read case study
            </span>
          </div>
        </div>
      </button>
    </article>
  );
};
