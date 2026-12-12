import Brand from "../../shared/Brand.jsx";

export default function LandingPage() {
  return (
    <main className="landing">
      <header className="topbar shell">
        <Brand />
        <nav className="topnav" aria-label="Main navigation">
          <a href="#process">How it works</a>
          <a href="#materials">Materials</a>
          <a className="nav-login" href="/login">
            Log in
          </a>
          <a className="button button-dark button-small" href="/signup">
            Get started <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <section className="hero shell">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" /> YOUR IDEA, MADE REAL
          </p>
          <h1>
            Good ideas
            <br />
            deserve to be
            <br />
            <em>made tangible.</em>
          </h1>
          <p className="hero-description">
            Thoughtful 3D printing for the things you imagine, design, and can’t
            wait to hold.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="/signup">
              Start a project <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href="#process">
              See how it works <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero-note">
            <span className="note-icon">✳</span>
            <span>
              From first sketch
              <br />
              to finished piece.
            </span>
          </div>
        </div>

        <div
          className="hero-art"
          aria-label="Abstract illustration of a 3D printed object"
        >
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-label label-top">
            <span>01 / DESIGN</span>
            <span className="label-line" />
          </div>
          <div className="object-shadow" />
          <div className="printed-object">
            <div className="object-top" />
            <div className="object-side" />
            <div className="object-face" />
            <div className="object-hole" />
            <div className="layer-lines" />
          </div>
          <div className="art-label label-bottom">
            <span className="label-line" />
            <span>MADE TO FIT YOUR IDEA</span>
          </div>
          <div className="art-stamp">
            F<br />K
          </div>
        </div>
        <div className="hero-index">
          <span>01</span>
          <span className="index-rule" />
          <span>03</span>
        </div>
      </section>

      <section className="process shell" id="process">
        <div className="section-intro">
          <p className="eyebrow">A BETTER WAY TO MAKE</p>
          <h2>
            From file to
            <br />
            <em>finished form.</em>
          </h2>
        </div>
        <div className="steps">
          <article className="step">
            <span className="step-number">01</span>
            <span className="step-symbol">⌘</span>
            <h3>Share your idea</h3>
            <p>
              Tell us what you’re making. A sketch, a file, or just the
              beginning of an idea.
            </p>
          </article>
          <article className="step">
            <span className="step-number">02</span>
            <span className="step-symbol">◈</span>
            <h3>We make it work</h3>
            <p>
              We’ll help choose the right material, finish, and approach for
              your project.
            </p>
          </article>
          <article className="step">
            <span className="step-number">03</span>
            <span className="step-symbol">✳</span>
            <h3>Make it tangible</h3>
            <p>
              Your custom print is made with care and delivered ready for what
              comes next.
            </p>
          </article>
        </div>
      </section>

      <section className="materials" id="materials">
        <div className="shell material-inner">
          <p className="eyebrow">BUILT AROUND YOUR PROJECT</p>
          <h2>
            Precision in every
            <br />
            <em>little detail.</em>
          </h2>
          <a href="/signup" className="button button-light">
            Let’s make something <span aria-hidden="true">↗</span>
          </a>
          <span className="material-orbit" aria-hidden="true" />
        </div>
      </section>
      <footer className="footer shell">
        <Brand />
        <span>Ideas take shape here.</span>
        <span>© 2026 Flykraft</span>
      </footer>
    </main>
  );
}
