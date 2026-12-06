import React from 'react';
import './App.scss';

const links = {
  github: 'https://github.com/sakshi13-m',
  linkedin: 'https://www.linkedin.com/in/sakshi-mahajan-13d99/',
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
      <header className="masthead" id="top">
        <a className="wordmark" href="#top" aria-label="Sakshi Mahajan, home"><span>SM</span> Sakshi Mahajan</a>
        <nav aria-label="Main navigation">
          <a href="#projects">Work</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main id="main-content" tabIndex={-1}>
        <section className="hero wrap" aria-labelledby="hero-title">
          <div>
            <p className="eyebrow">FRONTEND ENGINEER <span aria-hidden="true">·</span> BENGALURU, INDIA</p>
            <h1 id="hero-title">I’m Sakshi.<br /><em>I make complex work feel simple.</em></h1>
            <p className="intro">I build accessible, performant web products with React and TypeScript. Here’s what I’ve shipped, what I’m building next, and how I approach the problems in between.</p>
            <div className="actions">
              <a className="button primary" href="#projects">See selected work <span aria-hidden="true">↓</span></a>
              <a className="button secondary" href={links.github}>GitHub <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <aside className="build-index" aria-label="Project index">
            <div className="index-head"><span>THE BUILD INDEX</span><span>01 — 03</span></div>
            <a href="#expense-manager"><span className="index-icon icon-mint" aria-hidden="true">↗</span><span><strong>Expense Manager</strong><small>Currently building</small></span><span aria-hidden="true">01</span></a>
            <a href="#movieflix"><span className="index-icon icon-peach" aria-hidden="true">▷</span><span><strong>MovieFlix</strong><small>Live frontend demo</small></span><span aria-hidden="true">02</span></a>
            <a href="#bizdwaar"><span className="index-icon icon-lavender" aria-hidden="true">✳</span><span><strong>Bizdwaar</strong><small>AI product case study</small></span><span aria-hidden="true">03</span></a>
            <div className="index-proof"><strong>40<span>%</span></strong><p>fewer API calls after a React state-management improvement.</p></div>
          </aside>
        </section>

        <section className="work wrap" id="projects" aria-labelledby="work-title">
          <p className="eyebrow">01 / SELECTED WORK</p>
          <h2 id="work-title">Selected work.</h2>
          <p className="section-intro">A current build, a live demo, and an AI case study.</p>
          <div className="project-grid">
            <article className="project project-build" id="expense-manager" aria-labelledby="expense-title">
              <div className="project-visual expense-visual">
                <div className="visual-caption"><span>01 / PRODUCT IN DEVELOPMENT</span><span>Illustration</span></div>
                <div className="expense-mock" aria-hidden="true">
                  <div className="mock-caption">EXPENSE MANAGER <span>CONCEPT</span></div>
                  <p>Spending overview</p>
                  <div className="expense-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
                  <div className="mock-lines"><span></span><span></span><span></span></div>
                </div>
              </div>
              <div className="project-copy">
                <p className="eyebrow">CURRENT BUILD</p>
                <h3 id="expense-title">Expense Manager</h3>
                <p>I’m building a personal expense manager. The illustration is a design concept, not a screenshot or a live demo.</p>
                <p className="project-status">In development</p>
              </div>
            </article>
            <article className="project project-movie" id="movieflix" aria-labelledby="movie-title">
              <div className="project-visual movie-visual">
                <div className="visual-caption"><span>02 / LIVE DEMO</span><span>2012–2014</span></div>
                <div className="film-strip" aria-hidden="true"><span>12</span><span>13</span><span>14</span></div>
              </div>
              <div className="project-copy">
                <p className="eyebrow">FRONTEND PROJECT</p>
                <h3 id="movie-title">MovieFlix</h3>
                <p>A responsive movie browser with release-year groups and genre filters. Try it with a sample catalogue, no sign-in required.</p>
                <div className="actions">
                  <a className="button secondary" href={links.movie}>Try MovieFlix <span aria-hidden="true">↗</span></a>
                  <a className="text-link" href={links.movieCode}>Source code</a>
                </div>
              </div>
            </article>
          </div>
          <article className="feature" id="bizdwaar" aria-labelledby="biz-title">
            <div className="feature-copy">
              <p className="eyebrow">03 / AI CASE STUDY · 2026</p>
              <h3 id="biz-title">Bizdwaar</h3>
              <p>An AI-assisted catalogue builder for Indian micro-businesses. Owners describe what they sell, review the draft, and publish a business page that can receive customer enquiries.</p>
              <p><strong>The design decision:</strong> Ask for missing prices or product details instead of guessing.</p>
              <ul className="tags" aria-label="Bizdwaar technologies"><li>React</li><li>Node.js</li><li>Claude</li></ul>
              <div className="actions">
                <a className="button secondary" href={links.bizCode}>View repository <span aria-hidden="true">↗</span></a>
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
          <div><p className="eyebrow">03 / CONTACT</p><h2 id="contact-title">Let’s talk frontend.</h2><p>Reach out about frontend engineering roles or the projects here.</p></div>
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
