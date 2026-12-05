const profile = {
  name: 'DUOHNSON',
  focus: ['Pentesting', 'Linux', 'Networking'],
  github: 'https://github.com/duohnson',
};

function App() {
  return (
    <main className="portfolio">
      <header className="masthead">
        <a className="brand" href="#home" aria-label="DUOHNSON home">
          <span>{profile.name}</span>
          <span className="brand-note">PERSONAL PORTFOLIO</span>
        </a>
        <a
          className="github-link"
          href={profile.github}
          target="_blank"
          rel="noreferrer"
        >
          GITHUB <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="intro" id="home">
        <p className="eyebrow">INDEPENDENT LEARNING <span>/</span> 001</p>
        <h1>
          Security,
          <br />
          <span>from the inside.</span>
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

      <footer className="footer">
        <span>© 2026 {profile.name}</span>
        <span>AUTHORIZED PRACTICE ONLY</span>
      </footer>
    </main>
  );
}

export default App;
