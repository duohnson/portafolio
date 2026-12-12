import SiteHeader from './SiteHeader';
import { projects } from './projectData';
import { projectTypes, type ProjectType } from './projectTypes';
import { siteHref } from './sitePaths';

const profile = {
  name: 'DUOHNSON',
  fullName: 'Daniel Uohnson',
  focus: ['Pentesting', 'Linux', 'Networking'],
  exploring: [
    'Red Teaming',
    'Hacking Techniques & Methodologies',
    'Privilege Escalation',
    'Web Exploitation',
    'Windows',
    'Active Directory (Learning)',
  ],
  github: 'https://github.com/duohnson',
};

const featuredProjectKeys: { type: ProjectType; slug: string; screenshot?: string }[] = [
  { type: 'pentesting', slug: 'nahamstore', screenshot: 'captura1.png' },
  { type: 'pentesting', slug: 'twomillion', screenshot: 'thumbnail.png' },
];

const featuredProjects = featuredProjectKeys.flatMap(({ type, slug, screenshot }) => {
  const project = projects.find((item) => item.type === type && item.slug === slug);
  if (!project) return [];
  return [{
    project,
    screenshot: screenshot
      ? project.screenshots.find((image) => image.name === screenshot)
      : undefined,
    typeLabel: projectTypes.find((item) => item.id === project.type)?.label ?? project.type,
  }];
});

function App() {
  return (
    <main className="portfolio">
      <SiteHeader name={profile.name} github={profile.github} />

      <section className="intro" id="home">
        <p className="eyebrow">PRACTICE-DRIVEN EXPERIENCE <span>/</span> 001</p>
        <h1>
          Pentesting & <br />
          <span>Offensive Security.</span>
        </h1>
        <p className="summary">
          Continuous Learning, Practical Skills in Ethical Hacking.
        </p>
        <div className="focus">
          <span className="focus-label">FOCUS</span>
          <ul>
            {profile.focus.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="featured-work" aria-labelledby="featured-title">
        <div className="featured-heading">
          <div>
            <p className="eyebrow">SELECTED WORK <span>/</span> 002</p>
            <h2 id="featured-title">A few projects.</h2>
          </div>
          <a href={siteHref('content/')}>EXPLORE ALL PROJECTS <span aria-hidden="true">↗</span></a>
        </div>
        <ul className="featured-grid">
          {featuredProjects.map(({ project, screenshot, typeLabel }) => (
            <li className="featured-card" key={project.slug}>
              <a href={siteHref(`content/${project.type}/${project.slug}/`)}>
                <div className="featured-image">
                  {screenshot ? (
                    <img src={screenshot.src} alt={`${project.title} project preview`} loading="lazy" />
                  ) : (
                    <div className="featured-placeholder" aria-hidden="true">
                      <span>CASE / {project.slug}</span>
                      <strong>{project.title}</strong>
                      <small>{project.tags.slice(0, 3).join(' / ')}</small>
                    </div>
                  )}
                  <span>{typeLabel} <i aria-hidden="true">/</i> {project.platform}</span>
                </div>
                <div className="featured-card-content">
                  <h3>{project.title}<span aria-hidden="true">↗</span></h3>
                  <p>{project.description}</p>
                  <ul className="featured-tags">
                    {project.tags.slice(0, 3).map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="about" aria-labelledby="about-title">
        <p className="eyebrow">WHO AM I? <span>/</span> 003</p>
        <article className="about-card">
          <p className="about-kicker">ABOUT ME / DUOHNSON</p>
          <h2 id="about-title">{profile.fullName}</h2>
          <div className="about-description">
            <p>
              I’m a cybersecurity learner focused on Red Teaming, Hacking
              Techniques & Methodologies, Privilege Escalation, and Web
              Exploitation, with a strong interest in Linux and networking.
            </p>
            <p>
              I have knowledge in Windows and am currently learning Active
              Directory. I learn by exploring security labs, documenting what I
              discover, and building practical tools.
            </p>
            <p>
              On this website, I share my learning journey, labs, and insights
              into cybersecurity. My goal is to continuously improve my skills
              and contribute to the community by sharing knowledge and
              experiences.
            </p>
          </div>
          <ul className="about-focus">
            {profile.focus.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
          <div className="about-interests">
            <p className="about-kicker">CURRENTLY EXPLORING</p>
            <ul className="about-focus">
              {profile.exploring.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>
          <a
            className="about-link"
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            EXPLORE MY GITHUB <span aria-hidden="true">↗</span>
          </a>
        </article>
      </section>

      <footer className="footer">
        <span>© 2026 {profile.name}</span>
        <span>AUTHORIZED PRACTICE ONLY</span>
      </footer>
    </main>
  );
}

export default App;
