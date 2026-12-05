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

function App() {
  return (
    <main className="portfolio">
      <header className="masthead">
        <a className="brand" href="#home" aria-label="DUOHNSON home">
          <span>{profile.name}</span>
          <span className="brand-note">
            WORKS & PROJECTS <span aria-hidden="true">↗</span>
          </span>
        </a>
        <a
          className="github-link"
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          GITHUB <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="intro" id="home">
        <p className="eyebrow">PRACTICE-DRIVEN EXPERIENCE <span>/</span> 001</p>
        <h1>
          Continuous Learning, <br />
          <span>Practical Skills in Ethical Hacking.</span>
        </h1>
        <p className="summary">
          Learning how systems work, where they break, and how to make them
          stronger.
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

      <section className="about" aria-labelledby="about-title">
        <p className="eyebrow">WHO AM I? <span>/</span> 002</p>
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
