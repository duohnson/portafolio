import { useEffect, useRef } from 'react';
import { siteHref } from './sitePaths';

type SiteHeaderProps = {
  name: string;
  github: string;
  query?: string;
};

function SiteHeader({ name, github, query = '' }: SiteHeaderProps) {
  const searchInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      const target = event.target;
      const isTyping = target instanceof HTMLElement && (
        target.isContentEditable ||
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
      );
      if (event.key === '/' && !isTyping && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault();
        searchInput.current?.focus();
      }
    };

    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  return (
    <header className="masthead">
      <div className="brand">
        <a className="brand-name" href={siteHref()} aria-label={`${name} home`}>
          {name}
        </a>
        <a
          className="brand-note"
          href={siteHref('content/')}
        >
          WORKS & PROJECTS <span aria-hidden="true">↗</span>
        </a>
      </div>
      <form className="site-search" action={siteHref('content/')} method="get" role="search">
        <label className="visually-hidden" htmlFor="global-project-search">Search all projects</label>
        <input
          ref={searchInput}
          id="global-project-search"
          type="search"
          name="q"
          defaultValue={query}
          placeholder="Search all projects..."
        />
        <kbd aria-hidden="true">/</kbd>
        <button type="submit" aria-label="Search projects">⌕</button>
      </form>
      <a
        className="github-link"
        href={github}
        target="_blank"
        rel="noopener noreferrer"
      >
        GITHUB <span aria-hidden="true">↗</span>
      </a>
    </header>
  );
}

export default SiteHeader;

