import React, { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { ArticleItem } from '../data/portfolioData';

interface ArticleModalProps {
  article: ArticleItem | null;
  onClose: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({ article, onClose }) => {
  useEffect(() => {
    if (!article) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#121316]/60 backdrop-blur-xs p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[680px] max-h-[85vh] overflow-y-auto bg-[#F6F6F3] rounded-xl border border-[#DEDED8] shadow-2xl p-6 md:p-10 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-mono text-[#52555E]">
            <span>{article.publication}</span>
            <span aria-hidden="true">·</span>
            <span>{article.topic}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#121316] text-white hover:bg-[#1D4ED8] transition-colors shrink-0"
            aria-label="Close article summary"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <h2
          id="article-modal-title"
          className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-[#121316] leading-tight"
        >
          {article.title}
        </h2>

        <p className="text-base text-[#52555E] leading-relaxed">{article.summary}</p>

        <div className="pt-4 border-t border-[#DEDED8] space-y-3">
          <h3 className="text-xs font-mono text-[#6E717B]">Key Takeaways</h3>
          <ul className="space-y-2.5 text-sm text-[#121316] leading-relaxed">
            {article.keyTakeaways.map((point, idx) => (
              <li key={point} className="flex items-start gap-3">
                <span className="font-mono text-xs text-[#1D4ED8] mt-1 tabular-nums shrink-0">
                  0{idx + 1}.
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-4 border-t border-[#DEDED8] flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#52555E]">
            {article.tools.map((tool, i) => (
              <React.Fragment key={tool}>
                {i > 0 && <span aria-hidden="true">·</span>}
                <span>{tool}</span>
              </React.Fragment>
            ))}
          </div>
          <a
            href={article.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md bg-[#121316] text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
          >
            <span>Read on Medium</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};
