import React from 'react';
import './App.scss';

const links = {
  github: 'https://github.com/sakshi13-m',
  linkedin: 'https://www.linkedin.com/in/sakshi-mahajan-13d99/',
  bizdwaar: 'https://bizdwaar.in/',
  bizCode: 'https://github.com/sakshi13-m/BizDwaar',
  movie: 'https://sakshi13-m.github.io/Movie-List-App/',
  movieCode: 'https://github.com/sakshi13-m/Movie-List-App',
};

const strengths = [
  { number: '01', title: 'Frontend architecture', text: 'React, TypeScript, micro-frontends, and reusable component libraries.' },
  { number: '02', title: 'Accessible interactions', text: 'Keyboard navigation, screen-reader testing with NVDA, and responsive layouts.' },
  { number: '03', title: 'Performance & quality', text: 'State management, fewer unnecessary requests, and testing with Jest and Cypress.' },
];

export default function App() {
  return (
    <>
      <a className="skip" href="#main-content">Skip to content</a>
      <header className="masthead">
        <a className="wordmark" href="#top" aria-label="Sakshi Mahajan, home"><span>SM</span> Sakshi Mahajan</a>
        <nav aria-label="Main navigation">
          <a href="#projects">Work</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main id="main-content" tabIndex={-1}>
        <section className="hero wrap" id="top" aria-labelledby="hero-title">
          <div>
            <p className="eyebrow">FRONTEND ENGINEER <span aria-hidden="true">·</span> BENGALURU, INDIA</p>
            <h1 id="hero-title">I’m Sakshi.<br /><em>I build for the web.</em></h1>
            <p className="intro">I build accessible, performant interfaces with React and TypeScript. My work ranges from enterprise micro-frontends to a tool that helps small businesses publish their first catalogue.</p>
            <div className="actions">
              <a className="button primary" href="#projects">See selected work <span aria-hidden="true">↓</span></a>
              <a className="button secondary" href={links.github}>GitHub <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <aside className="hero-note" aria-label="Frontend engineering impact">
            <p className="eyebrow">ONE RESULT I’M PROUD OF</p>
            <p className="stat">40<span>%</span></p>
            <p className="stat-label">fewer API calls</p>
            <p>By improving how shared state was managed in a React application.</p>
          </aside>
        </section>

        <section className="work wrap" id="projects" aria-labelledby="work-title">
          <p className="eyebrow">01 / SELECTED WORK</p>
          <h2 id="work-title">See what I’ve shipped.</h2>
          <article className="feature">
            <div className="feature-copy">
              <p className="eyebrow">FEATURED PROJECT · 2026</p>
              <h3>Bizdwaar</h3>
              <p>An AI-assisted catalogue builder for Indian micro-businesses. Owners describe what they sell, review the draft, and publish a business page that can receive customer enquiries.</p>
              <p><strong>The design decision:</strong> Ask for missing prices or product details instead of guessing.</p>
              <ul className="tags" aria-label="Bizdwaar technologies"><li>React</li><li>Node.js</li><li>Claude</li></ul>
              <div className="actions">
                <a className="button primary" href={links.bizdwaar}>Try Bizdwaar <span aria-hidden="true">↗</span></a>
                <a className="text-link" href={links.bizCode}>Source code</a>
                <a className="text-link" href={links.bizCode + '/blob/main/docs/architecture.md'}>Architecture</a>
              </div>
            </div>
            <aside className="illustration" aria-labelledby="biz-workflow-title">
              <div className="walkthrough">
                <div className="walkthrough-top">
                  <span>INTERACTIVE EXAMPLE</span>
                  <span className="demo-badge">No live AI</span>
                </div>
                <h4 id="biz-workflow-title">Would you publish this?</h4>
                <p className="walkthrough-intro">Step through a fictional product listing and see what Bizdwaar refuses to guess.</p>
                <details open>
                  <summary><span className="step-number">01</span> The seller describes a product</summary>
                  <div className="step-body"><p><strong>Sara:</strong> “I make hand-poured lavender candles in glass jars.”</p></div>
                </details>
                <details>
                  <summary><span className="step-number">02</span> AI drafts, but doesn’t guess</summary>
                  <div className="step-body"><p><strong>Draft:</strong> Hand-poured lavender candle in a glass jar.</p><p><strong>Still needed:</strong> What’s the price? How big is the candle?</p></div>
                </details>
                <details>
                  <summary><span className="step-number">03</span> The owner decides what goes live</summary>
                  <div className="step-body"><p><strong>Sara confirms:</strong> ₹450, 150 g.</p><p><strong>Ready to publish:</strong> Hand-poured lavender candle · 150 g · ₹450.</p></div>
                </details>
              </div>
            </aside>
          </article>
          <article className="project">
            <div>
              <p className="eyebrow">FRONTEND DEMO</p>
              <h3>MovieFlix</h3>
              <p>A responsive movie browser with year groups and genre filters. The public demo uses a small sample catalogue and works without an account or API key.</p>
              <ul className="tags" aria-label="MovieFlix technologies"><li>React</li><li>TypeScript</li><li>SCSS</li></ul>
            </div>
            <div className="actions">
              <a className="button secondary" href={links.movie}>Try MovieFlix <span aria-hidden="true">↗</span></a>
              <a className="text-link" href={links.movieCode}>Source code</a>
            </div>
          </article>
        </section>

        <section className="wrap experience" id="experience" aria-labelledby="experience-title">
          <p className="eyebrow">02 / EXPERIENCE</p>
          <h2 id="experience-title">Frontend work, in practice.</h2>
          <div className="role"><div><h3>NatWest Group</h3><p>Engineering · Sep 2022 onward</p></div><p>Built React and TypeScript modules for Carbon Planner and worked on an SSO micro-frontend. Improved shared state management to reduce API calls by 40%.</p></div>
          <div className="role"><div><h3>Deqode</h3><p>Solution Engineer · Jan 2021 to Sep 2022</p></div><p>Built reusable Storybook components, integrated Auth0 and Sentry, and helped bring React apps and their component library into a shared monorepo.</p></div>
          <div className="strengths" id="skills" aria-label="Core skills">
            {strengths.map(item => <div key={item.number}><p className="eyebrow">{item.number}</p><h3>{item.title}</h3><p>{item.text}</p></div>)}
          </div>
        </section>

        <section className="contact wrap" id="contact" aria-labelledby="contact-title">
          <div><p className="eyebrow">03 / CONTACT</p><h2 id="contact-title">Let’s talk frontend.</h2><p>Reach out about frontend engineering roles, projects, or Bizdwaar.</p></div>
          <div className="actions">
            <a className="button primary" href="mailto:sakshiwork8@gmail.com">Email me <span aria-hidden="true">↗</span></a>
            <a className="text-link" href={links.linkedin}>LinkedIn</a>
            <a className="text-link" href={links.github}>GitHub</a>
          </div>
        </section>
      </main>
      <footer className="wrap footer"><span>Sakshi Mahajan</span><a href="#top">Back to top ↑</a></footer>
    </>
  );
}
