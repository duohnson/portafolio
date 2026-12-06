import { Suspense, useEffect, useMemo, useState } from 'react';
import { projects } from './projectData';
import { projectTypes } from './projectTypes';
import SiteHeader from './SiteHeader';
import { routePath, siteHref } from './sitePaths';

const profile = {
  name: 'DUOHNSON',
  github: 'https://github.com/duohnson',
};

type WriteupHeading = { id: string; title: string; level: number };

function Content() {
  const [query] = useState(() => new URLSearchParams(window.location.search).get('q') ?? '');
  const [platform, setPlatform] = useState('All platforms');
  const [page, setPage] = useState(1);
  const [activeScreenshot, setActiveScreenshot] = useState<number | null>(null);
  const [writeupHeadings, setWriteupHeadings] = useState<WriteupHeading[]>([]);
  const pageSize = 20;
  const path = routePath(window.location.pathname).split('/').filter(Boolean);
  const selectedType = projectTypes.find(
    (projectType) => projectType.id === path[1],
  );
  const projectSlug = path[2];
  const selectedProject =
    selectedType && projectSlug
      ? projects.find(
          (project) =>
            project.type === selectedType.id && project.slug === projectSlug,
        )
      : undefined;
  const visibleProjects = useMemo(
    () => selectedType
      ? projects.filter((project) => project.type === selectedType.id)
      : projects,
    [selectedType?.id],
  );
  const searchScope = query.trim() ? projects : visibleProjects;
  const platforms = useMemo(
    () => [...new Set(searchScope.map((project) => project.platform))].sort(),
    [searchScope],
  );
  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return searchScope.filter((project) => {
      const matchesPlatform = platform === 'All platforms' || project.platform === platform;
      const typeLabel = projectTypes.find((type) => type.id === project.type)?.label ?? '';
      const searchableText = [project.title, project.slug, project.description, project.platform, typeLabel, ...project.tags].join(' ').toLowerCase();
      return matchesPlatform && (!normalizedQuery || searchableText.includes(normalizedQuery));
    });
  }, [searchScope, query, platform]);
  const pageCount = Math.max(1, Math.ceil(filteredProjects.length / pageSize));
  const pageProjects = filteredProjects.slice((page - 1) * pageSize, page * pageSize);
  const invalidType = Boolean(path[1] && !selectedType);
  const pageTitle =
    selectedProject?.title ??
    (query.trim() ? 'Search Results' : undefined) ??
    selectedType?.label ??
    (projectSlug || invalidType ? 'Not Found' : 'Works & Projects');

  useEffect(() => {
    document.title = `${profile.name} — ${pageTitle}`;
  }, [pageTitle]);

  useEffect(() => {
    setPage(1);
    setPlatform('All platforms');
    setActiveScreenshot(null);
  }, [selectedType?.id]);

  useEffect(() => {
    setWriteupHeadings([]);
    if (!selectedProject) return;

    const writeup = document.querySelector('.project-writeup');
    if (!writeup) return;

    const collectHeadings = () => {
      const occurrences = new Map<string, number>();
      const headings = Array.from(writeup.querySelectorAll('h2, h3')).map((heading) => {
        const title = heading.textContent?.trim() ?? '';
        const base = title
          .toLowerCase()
          .normalize('NFKD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '') || 'section';
        const occurrence = (occurrences.get(base) ?? 0) + 1;
        occurrences.set(base, occurrence);
        const id = occurrence === 1 ? `section-${base}` : `section-${base}-${occurrence}`;
        heading.id = id;
        return { id, title, level: Number(heading.tagName.slice(1)) };
      });

      setWriteupHeadings((current) =>
        current.length === headings.length && current.every((item, index) =>
          item.id === headings[index]?.id && item.title === headings[index]?.title,
        ) ? current : headings,
      );
    };

    collectHeadings();
    const observer = new MutationObserver(collectHeadings);
    observer.observe(writeup, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [selectedProject]);

  const screenshots = selectedProject?.screenshots ?? [];
  useEffect(() => {
    if (activeScreenshot === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveScreenshot(null);
      if (event.key === 'ArrowRight') setActiveScreenshot((index) => index === null ? null : (index + 1) % screenshots.length);
      if (event.key === 'ArrowLeft') setActiveScreenshot((index) => index === null ? null : (index - 1 + screenshots.length) % screenshots.length);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeScreenshot, screenshots.length]);

  return (
    <main className="portfolio content-page">
      <SiteHeader name={profile.name} github={profile.github} query={query} />
      <div className="content-layout">
        <aside className="type-sidebar">
          <div className="type-heading">
            <h2>TYPE</h2>
            <span>{String(projectTypes.length + 1).padStart(2, '0')}</span>
          </div>
          <nav aria-label="Project types">
            <ul className="type-list">
              <li>
                <a className="type-option" href={siteHref('content/')} aria-current={!selectedType && !query.trim() ? 'page' : undefined}>
                  All types
                </a>
              </li>
              {projectTypes.map((projectType) => (
                <li key={projectType.id}>
                  <a
                    className="type-option"
                    href={siteHref(`content/${projectType.id}/`)}
                    aria-current={!query.trim() && selectedType?.id === projectType.id ? 'page' : undefined}
                  >
                    {projectType.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <section className="content-main" aria-live="polite">
          <div className="content-breadcrumb">
            <a href="/">HOME</a>
            <span aria-hidden="true">/</span>
            <span>WORKS & PROJECTS</span>
            {selectedType && !query.trim() && (
              <>
                <span aria-hidden="true">/</span>
                <a href={siteHref(`content/${selectedType.id}/`)}>{selectedType.label}</a>
              </>
            )}
            {selectedProject && (
              <>
                <span aria-hidden="true">/</span>
                <span>{selectedProject.title}</span>
              </>
            )}
          </div>
          <p className="content-kicker">
            {selectedProject
              ? `${selectedProject.platform} / ${selectedType?.label}`
              : query.trim() ? 'PROJECT SEARCH / ALL TYPES' : 'PROJECT ARCHIVE / TYPE'}
          </p>
          <h1>
            {selectedProject?.title ??
              (query.trim() ? 'SEARCH RESULTS' : selectedType?.label) ??
              (invalidType || projectSlug
                ? 'PROJECT NOT FOUND'
                : 'WORKS & PROJECTS')}
          </h1>
          <p className="content-description">
            {selectedProject?.description ??
              (query.trim()
                ? <>Matches across all project types for “{query.trim()}”.</>
                : selectedType
                  ? `A collection of ${selectedType.label} work, labs, and experiments.`
                  : 'A collection of work, labs, and experiments organized by type.')}
          </p>

          {selectedProject ? (
            <article className={`project-detail${writeupHeadings.length >= 3 ? ' has-toc' : ''}`}>
              <ul className="project-tags">
                {selectedProject.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              {writeupHeadings.length >= 3 && (
                <nav className="writeup-toc" aria-label="On this page">
                  <p>ON THIS PAGE</p>
                  <ol>
                    {writeupHeadings.map((heading) => (
                      <li className={heading.level === 3 ? 'toc-subheading' : undefined} key={heading.id}>
                        <a href={`#${heading.id}`}>{heading.title}</a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}
              {selectedProject.Writeup && (
                <div className="project-writeup markdown-writeup">
                  <Suspense fallback={null}>
                    <selectedProject.Writeup
                      screenshots={selectedProject.screenshots}
                      onScreenshotOpen={setActiveScreenshot}
                    />
                  </Suspense>
                </div>
              )}
              {(selectedProject.website || selectedProject.repository) && (
                <div className="project-external-links">
                  {selectedProject.website && <a href={selectedProject.website} target="_blank" rel="noopener noreferrer">LIVE WEBSITE ↗</a>}
                  {selectedProject.repository && <a href={selectedProject.repository} target="_blank" rel="noopener noreferrer">GITHUB REPOSITORY ↗</a>}
                </div>
              )}
            </article>
          ) : projectSlug || (path[1] && !selectedType) ? (
            <div className="projects-empty">
              <span>PROJECT NOT FOUND</span>
              <p>
                This project page is not available yet.{' '}
                <a
                  href={
                    selectedType
                      ? siteHref(`content/${selectedType.id}/`)
                      : siteHref('content/')
                  }
                >
                  Browse project types
                </a>
                .
              </p>
            </div>
          ) : !invalidType && !projectSlug && visibleProjects.length > 0 ? (
            <>
              <div className="project-tools">
                {platforms.length > 1 && <label className="platform-filter"><span className="visually-hidden">Filter by platform</span><select value={platform} onChange={(event) => { setPlatform(event.target.value); setPage(1); }}><option>All platforms</option>{platforms.map((item) => <option key={item}>{item}</option>)}</select></label>}
                <span className="project-count">{filteredProjects.length} PROJECTS</span>
              </div>
              {pageProjects.length > 0 ? <ul className="project-list">
              {pageProjects.map((project, index) => (
                <li className="project-row" key={project.title}>
                  <a
                    className="project-row-link"
                    href={siteHref(`content/${project.type}/${project.slug}/`)}
                  >
                    <span className="project-index">{String((page - 1) * pageSize + index + 1).padStart(3, '0')}</span>
                    <span className="project-row-main"><span className="project-row-heading"><strong>{project.title}</strong><span>{projectTypes.find((type) => type.id === project.type)?.label}</span><span>{project.platform}</span></span><span className="project-row-description">{project.description}</span></span>
                    <span className="project-row-tags">{project.tags.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}</span>
                    <span className="project-link" aria-label="Open project">↗</span>
                  </a>
                </li>
              ))}
              </ul> : <div className="projects-empty"><span>NO MATCHES</span><p>Try another search or platform.</p></div>}
              {pageCount > 1 && <nav className="pagination" aria-label="Project pages"><button type="button" onClick={() => setPage((current) => Math.max(1, current - 1))} disabled={page === 1}>← Previous</button><span>PAGE {page} OF {pageCount}</span><button type="button" onClick={() => setPage((current) => Math.min(pageCount, current + 1))} disabled={page === pageCount}>Next →</button></nav>}
            </>
          ) : selectedType ? (
            <div className="projects-empty">
              <span>NO PROJECTS LISTED</span>
              <p>
                Projects in {selectedType.label} will appear here.
              </p>
            </div>
          ) : (
            <div className="projects-empty">
              <span>SELECT A TYPE</span>
              <p>Choose a project type to browse its work.</p>
            </div>
          )}
        </section>
      </div>
      <footer className="footer">
        <span>© 2026 {profile.name}</span>
        <span>AUTHORIZED PRACTICE ONLY</span>
      </footer>
      {activeScreenshot !== null && screenshots[activeScreenshot] && selectedProject && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Screenshot preview" onClick={() => setActiveScreenshot(null)}>
          <button className="lightbox-close" type="button" onClick={() => setActiveScreenshot(null)} aria-label="Close image">×</button>
          {screenshots.length > 1 && <button className="lightbox-prev" type="button" onClick={(event) => { event.stopPropagation(); setActiveScreenshot((activeScreenshot - 1 + screenshots.length) % screenshots.length); }} aria-label="Previous image">‹</button>}
          <figure onClick={(event) => event.stopPropagation()}>
            <img src={screenshots[activeScreenshot].src} alt={`${selectedProject.title} screenshot ${activeScreenshot + 1}`} />
            <figcaption>{selectedProject.title} · {screenshots[activeScreenshot].name} · {String(activeScreenshot + 1).padStart(2, '0')} / {String(screenshots.length).padStart(2, '0')}</figcaption>
          </figure>
          {screenshots.length > 1 && <button className="lightbox-next" type="button" onClick={(event) => { event.stopPropagation(); setActiveScreenshot((activeScreenshot + 1) % screenshots.length); }} aria-label="Next image">›</button>}
        </div>
      )}
    </main>
  );
}

export default Content;
