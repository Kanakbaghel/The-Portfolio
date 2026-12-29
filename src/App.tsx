import React, { useMemo, useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import {
  ADDITIONAL_WORK,
  ARTICLES,
  ArticleItem,
  CERTIFICATIONS,
  EXPERIENCE_AND_EDUCATION,
  FILTER_TABS,
  MARQUEE_TERMS,
  MORE_WORK,
  PROFILE,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
  TOOLKIT_GROUPS,
} from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { ProjectCard } from './components/ProjectCard';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ArticleModal } from './components/ArticleModal';
import { ContactSection } from './components/ContactSection';

export default function App() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const allModalProjects = useMemo(() => [...PROJECTS, ...MORE_WORK], []);

  const handleNavigateProject = (direction: 'prev' | 'next') => {
    if (!selectedProject) return;
    const isInMain = PROJECTS.some((p) => p.id === selectedProject.id);
    const list =
      activeFilter !== 'all' && isInMain
        ? filteredProjects
        : allModalProjects;
    const currentIndex = list.findIndex((p) => p.id === selectedProject.id);
    if (currentIndex === -1) return;
    const nextIndex =
      direction === 'next'
        ? (currentIndex + 1) % list.length
        : (currentIndex - 1 + list.length) % list.length;
    setSelectedProject(list[nextIndex]);
  };

  const marqueeItems = [...MARQUEE_TERMS, ...MARQUEE_TERMS];

  return (
    <div id="top" className="min-h-screen bg-[#F6F6F3] text-[#121316] flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Split */}
        <section className="max-w-[1200px] mx-auto px-6 md:px-10 pt-10 md:pt-20 pb-12 md:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left column: Typographic anchor */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-8 md:gap-10 py-1 md:py-2">
              <div className="space-y-5 md:space-y-6">
                <p className="text-xs font-mono text-[#52555E] tracking-wide">
                  {PROFILE.role}
                </p>

                <h1 className="font-display text-[clamp(2.2rem,4.4vw,3.85rem)] font-semibold tracking-[-0.03em] leading-[1.06] text-[#121316]">
                  Data analytics with a finance edge,{' '}
                  <span className="font-editorial italic font-normal text-[#1D4ED8]">
                    machine learning
                  </span>
                  , and AI agents.
                </h1>

                <p className="text-base md:text-[17px] text-[#52555E] leading-relaxed max-w-xl">
                  I&apos;m Kanak Baghel, based in Faridabad, Haryana. Combining a BBA in Financial
                  Investment Analysis with an IIT Guwahati PG certification in Data Science &amp;
                  GenAI, I&apos;m a data analyst working with SQL, Python, Power BI and Tableau, and I also build
                  ML models and AI agents.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 sm:gap-5 pt-2">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-md bg-[#121316] text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
                >
                  <span>Explore Selected Work</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>

                <div className="flex items-center gap-4 sm:gap-5 text-sm font-medium text-[#52555E]">
                  <a
                    href="/Kanak_Baghel_Resume.pdf"
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#121316] transition-colors whitespace-nowrap"
                  >
                    <span>Résumé</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={PROFILE.links.githubRepos}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#121316] transition-colors whitespace-nowrap"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#121316] transition-colors whitespace-nowrap"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={PROFILE.links.kaggle}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#121316] transition-colors whitespace-nowrap"
                  >
                    <span>Kaggle</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right column: Editorial visual */}
            <div className="lg:col-span-6">
              <div className="w-full h-[300px] sm:h-[400px] lg:h-full lg:min-h-[420px] rounded-xl overflow-hidden border border-[#DEDED8] bg-[#EFEFEA]">
                <img
                  src="/src/assets/images/hero_analytics_editorial.webp"
                  alt="Architectural blocks of alabaster, aluminum, frosted glass, and cobalt glass representing data analytics"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Full-width 4-column proof strip below the split */}
          <div className="mt-12 md:mt-16 pt-8 pb-8 border-y border-[#DEDED8] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {PROFILE.proofStats.map((stat) => (
              <div key={stat.label} className="space-y-1.5">
                <p className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-[#121316] tabular-nums">
                  {stat.value}
                </p>
                <p className="text-sm font-medium text-[#121316]">{stat.label}</p>
                <p className="text-xs text-[#6E717B] leading-relaxed">{stat.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Subtle editorial marquee divider */}
        <div
          aria-hidden="true"
          className="border-y border-[#DEDED8] bg-[#EFEFEA] py-3.5 overflow-hidden select-none"
        >
          <div className="marquee-track items-center gap-10 text-xs font-mono text-[#52555E]">
            {marqueeItems.map((term, idx) => (
              <span key={`${term}-${idx}`} className="inline-flex items-center gap-10 whitespace-nowrap">
                <span>{term}</span>
                <span className="text-[#1D4ED8]">/</span>
              </span>
            ))}
          </div>
        </div>

        {/* Selected Work: 5 Main Projects */}
        <section id="work" className="max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12">
            <div className="space-y-2.5 max-w-xl">
              <p className="text-xs font-mono text-[#6E717B]">Selected Work</p>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-[#121316]">
                Main projects across analytics, datathons &amp; AI agents
              </h2>
            </div>

            {/* Interactive segmented filter bar */}
            <div
              role="tablist"
              aria-label="Filter projects by discipline"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#EAEAE4] border border-[#DEDED8] self-start lg:self-auto"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white text-[#121316] shadow-xs'
                        : 'text-[#52555E] hover:text-[#121316]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {activeFilter === 'all' ? (
            <div className="space-y-6">
              {/* Analytics, ML and open data first */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {PROJECTS.filter((p) => p.category !== 'agents').map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onSelect={setSelectedProject}
                    forceStandardSpan
                  />
                ))}
              </div>

              {/* Sanyam, Invoice Chaser, IsoTherm, AutoPatch PR Agent */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {PROJECTS.filter((p) => p.category === 'agents').map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onSelect={setSelectedProject}
                    forceStandardSpan
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={setSelectedProject}
                  forceStandardSpan
                />
              ))}
            </div>
          )}

          {/* Compact "More work" list (other 4 projects + additional repos) */}
          <div className="mt-14 md:mt-16 pt-10 border-t border-[#DEDED8]">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
              <h3 className="font-display text-lg font-semibold text-[#121316]">
                More work
              </h3>
              <a
                href={PROFILE.links.githubRepos}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-mono text-[#52555E] hover:text-[#1D4ED8] transition-colors whitespace-nowrap"
              >
                <span>All GitHub repositories</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="divide-y divide-[#DEDED8] border-y border-[#DEDED8]">
              {MORE_WORK.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="group w-full py-4 text-left flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-8 hover:bg-white/60 px-2 -mx-2 rounded-md transition-colors cursor-pointer"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 min-w-0">
                    <span className="font-medium text-sm text-[#121316] group-hover:text-[#1D4ED8] transition-colors whitespace-nowrap">
                      {project.title}
                    </span>
                    <span className="text-xs font-mono text-[#6E717B] whitespace-nowrap">
                      {project.context}
                    </span>
                  </div>
                  <div className="flex items-center justify-between md:justify-end gap-4 min-w-0">
                    <span className="text-xs text-[#52555E] truncate">{project.subtitle}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#6E717B] group-hover:text-[#1D4ED8] shrink-0 transition-colors" />
                  </div>
                </button>
              ))}

              {ADDITIONAL_WORK.map((repo) => (
                <a
                  key={repo.title}
                  href={repo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group py-4 flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-8 hover:bg-white/60 px-2 -mx-2 rounded-md transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 min-w-0">
                    <span className="font-medium text-sm text-[#121316] group-hover:text-[#1D4ED8] transition-colors whitespace-nowrap">
                      {repo.title}
                    </span>
                    {repo.category && (
                      <span className="text-xs font-mono text-[#6E717B] whitespace-nowrap">
                        {repo.category}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between md:justify-end gap-4 min-w-0">
                    {repo.note && (
                      <span className="text-xs text-[#52555E] truncate">{repo.note}</span>
                    )}
                    <ArrowUpRight className="w-4 h-4 text-[#6E717B] group-hover:text-[#1D4ED8] shrink-0 transition-colors" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Education, Honours & Experience Hairline Index */}
        <section id="experience" className="border-t border-[#DEDED8] bg-white">
          <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
              <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-24 lg:self-start">
                <p className="text-xs font-mono text-[#6E717B]">Education &amp; Experience</p>
                <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-[#121316] leading-tight">
                  From finance foundations to{' '}
                  <span className="font-editorial italic font-normal text-[#1D4ED8]">
                    applied AI &amp; analytics
                  </span>
                </h2>
                <p className="text-sm md:text-[15px] text-[#52555E] leading-relaxed">
                  A progression from finance and investment analysis through SQL, Python, Power BI,
                  and IIT Guwahati GenAI training—into open source, datathons, and AI agents.
                </p>
              </div>

              <div className="lg:col-span-8 divide-y divide-[#DEDED8] border-y border-[#DEDED8]">
                {EXPERIENCE_AND_EDUCATION.map((item) => (
                  <article key={item.index} className="py-7 md:py-8 first:pt-7 last:pb-7">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-3">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs font-mono text-[#6E717B] tabular-nums">
                        <span className="text-[#1D4ED8]">{item.index}.</span>
                        <span>{item.type}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.location}</span>
                      </div>
                      <span className="text-xs font-mono text-[#6E717B] whitespace-nowrap">
                        {item.period}
                      </span>
                    </div>

                    <h3 className="font-display text-lg sm:text-xl md:text-2xl font-semibold tracking-tight text-[#121316]">
                      {item.role}
                    </h3>
                    <p className="text-sm font-medium text-[#1D4ED8] mt-1">{item.organization}</p>
                    <p className="text-sm md:text-[15px] text-[#52555E] leading-relaxed mt-3 max-w-2xl">
                      {item.summary}
                    </p>

                    {item.highlights.length > 0 && (
                      <ul className="mt-4 space-y-1.5 text-sm text-[#121316]">
                        {item.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-start gap-2.5">
                            <span aria-hidden="true" className="text-[#9B9E98]">—</span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {item.link && (
                      <a
                        href={item.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#121316] hover:text-[#1D4ED8] underline underline-offset-4 decoration-[#DEDED8] hover:decoration-[#1D4ED8] transition-colors"
                      >
                        <span>{item.link.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Verified Certifications & Credentials */}
        <section id="credentials" className="border-t border-[#DEDED8]">
          <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
              <div className="space-y-2.5 max-w-xl">
                <p className="text-xs font-mono text-[#6E717B]">Credentials</p>
                <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-[#121316]">
                  Certifications &amp; simulations
                </h2>
              </div>
              <p className="text-sm text-[#52555E] max-w-sm">
                Includes E&amp;ICT Academy (IIT Guwahati), IBM, Deloitte, Quantium, OneRoadmap, and
                The IoT Academy credentials.
              </p>
            </div>

            <div className="divide-y divide-[#DEDED8] border-y border-[#DEDED8]">
              {CERTIFICATIONS.map((cert, idx) => {
                const rowContent = (
                  <>
                    <div className="md:col-span-5 space-y-1">
                      <h3 className="font-display text-base md:text-lg font-semibold tracking-tight text-[#121316] group-hover:text-[#1D4ED8] transition-colors">
                        {cert.title}
                      </h3>
                      {(cert.label || cert.credentialId) && (
                        <p className="text-xs font-mono text-[#6E717B] tabular-nums">
                          {cert.label}
                          {cert.label && cert.credentialId ? ' · ' : ''}
                          {cert.credentialId ? `ID: ${cert.credentialId}` : ''}
                        </p>
                      )}
                    </div>
                    <div className="md:col-span-4 text-sm text-[#52555E]">{cert.issuer}</div>
                    <div className="md:col-span-3 flex items-center md:justify-end gap-4 text-xs font-mono text-[#6E717B] tabular-nums">
                      {cert.date && <span>{cert.date}</span>}
                      {cert.href && (
                        <span className="inline-flex items-center gap-1 font-sans font-medium text-[#121316] group-hover:text-[#1D4ED8] transition-colors whitespace-nowrap">
                          <span>View</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </div>
                  </>
                );

                return cert.href ? (
                  <a
                    key={`${cert.title}-${idx}`}
                    href={cert.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-center hover:bg-white/60 px-2 -mx-2 rounded-md transition-colors"
                  >
                    {rowContent}
                  </a>
                ) : (
                  <div
                    key={`${cert.title}-${idx}`}
                    className="py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-center px-2 -mx-2"
                  >
                    {rowContent}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Published Writing & Technical Walkthroughs */}
        <section id="writing" className="border-t border-[#DEDED8] bg-white">
          <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
              <div className="space-y-2.5 max-w-xl">
                <p className="text-xs font-mono text-[#6E717B]">Writing &amp; Notes</p>
                <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-[#121316]">
                  Articles published on Medium
                </h2>
              </div>
              <p className="text-sm text-[#52555E] max-w-sm">
                Select any article to preview its summary or read the full post on Medium.
              </p>
            </div>

            <div className="divide-y divide-[#DEDED8] border-y border-[#DEDED8]">
              {ARTICLES.map((article) => (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => setSelectedArticle(article)}
                  className="group w-full py-6 md:py-8 text-left grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-center hover:bg-[#F6F6F3] transition-colors px-2 -mx-2 rounded-md cursor-pointer"
                >
                  <div className="md:col-span-2 flex items-center gap-2 text-xs font-mono text-[#6E717B] tabular-nums">
                    <span>{article.index}.</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.publication}</span>
                  </div>

                  <div className="md:col-span-7 space-y-1.5">
                    <h3 className="font-display text-lg md:text-xl font-semibold tracking-tight text-[#121316] group-hover:text-[#1D4ED8] transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-xs font-mono text-[#6E717B]">
                      {article.topic}
                      <span aria-hidden="true"> · </span>
                      {article.tools.join(' / ')}
                    </p>
                  </div>

                  <div className="md:col-span-3 flex items-center md:justify-end gap-2 text-sm font-medium text-[#121316] group-hover:text-[#1D4ED8] transition-colors whitespace-nowrap">
                    <span>Read summary</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Analytical Toolkit */}
        <section id="toolkit" className="border-t border-[#DEDED8] bg-[#EFEFEA]/60">
          <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-24">
            <div className="space-y-2.5 max-w-xl mb-12 md:mb-14">
              <p className="text-xs font-mono text-[#6E717B]">Capabilities</p>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-[#121316]">
                Skills across analytics, AI &amp; leadership
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
              {TOOLKIT_GROUPS.map((group) => (
                <div key={group.index} className="pt-6 border-t border-[#C9C9C1] space-y-5">
                  <div className="space-y-2">
                    <span className="text-xs font-mono text-[#1D4ED8] tabular-nums">
                      {group.index}.
                    </span>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-[#121316]">
                      {group.title}
                    </h3>
                    <p className="text-sm text-[#52555E] leading-relaxed">{group.description}</p>
                  </div>

                  <ul className="space-y-2.5 text-sm text-[#121316]">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="pb-2.5 border-b border-[#DEDED8] last:border-b-0 last:pb-0"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ContactSection />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#DEDED8] bg-[#F6F6F3]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6E717B]">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. Data Analytics, ML &amp; AI Agents.
          </p>
          <div className="flex items-center gap-6">
            <a
              href={PROFILE.links.githubRepos}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#121316] transition-colors"
            >
              GitHub
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#121316] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.links.kaggle}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#121316] transition-colors"
            >
              Kaggle
            </a>
            <a href="#top" className="hover:text-[#121316] transition-colors">
              Back to top
            </a>
          </div>
        </div>
      </footer>

      {/* Case Study Lightbox Modal */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigate={handleNavigateProject}
      />

      {/* Article Brief Modal */}
      <ArticleModal article={selectedArticle} onClose={() => setSelectedArticle(null)} />
    </div>
  );
}
