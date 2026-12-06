import React from 'react';
import './App.scss';

const links = {
  github: 'https://github.com/sakshi13-m',
  linkedin: 'https://www.linkedin.com/in/sakshi-mahajan-13d99/',
  bizCode: 'https://github.com/sakshi13-m/BizDwaar',
  movie: 'https://sakshi13-m.github.io/Movie-List-App/',
  movieCode: 'https://github.com/sakshi13-m/Movie-List-App',
};

const skillGroups = [
  { id: 'frontend', number: '01', title: 'Frontend architecture', text: 'Reusable components, shared state, and micro-frontends.', tags: ['React', 'TypeScript', 'Redux Toolkit', 'React Context', 'Micro-frontends', 'Storybook'] },
  { id: 'quality', number: '02', title: 'Accessibility & quality', text: 'Keyboard and screen-reader testing, responsive layouts, and automated tests.', tags: ['NVDA', 'Jest', 'Cypress', 'Responsive design'] },
  { id: 'ai', number: '03', title: 'Applied AI', text: 'In Bizdwaar, I built a catalogue drafting flow that asks for missing facts and lets the owner review before publishing.', tags: ['Claude API', 'LLM integration', 'Prompt design', 'Human-in-the-loop review'] },
];

function Tags({ label, items }: { label: string; items: readonly string[] }) {
  return <ul className="tags" aria-label={label}>{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main-content">Skip to content</a>
      <header className="masthead" id="top">
        <a className="wordmark" href="#top" aria-label="Sakshi Mahajan, home"><span>SM</span> Sakshi Mahajan</a>
        <nav aria-label="Main navigation">
          <a href="#projects">Work</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Tech stack</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main id="main-content" tabIndex={-1}>
        <section className="hero wrap" aria-labelledby="hero-title">
          <div>
            <p className="eyebrow">FRONTEND ENGINEER <span aria-hidden="true">·</span> BENGALURU, INDIA</p>
            <h1 id="hero-title">I’m Sakshi.<br /><em>I make complex work feel simple.</em></h1>
            <p className="intro">I build accessible, performant web products with React and TypeScript. At NatWest, that’s meant building for carbon tracking and single sign-on. In my own projects, I’m exploring where AI helps and where people should stay in control.</p>
            <div className="actions">
              <a className="button primary" href="#projects">See selected work <span aria-hidden="true">↓</span></a>
              <a className="button secondary" href="#experience">View experience <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <aside className="build-index" aria-label="Project index">
            <div className="index-head"><span>THE BUILD INDEX</span><span>01 — 03</span></div>
            <a href="#expense-manager"><span className="index-icon icon-mint" aria-hidden="true">↗</span><span><strong>Expense Manager</strong><small>Currently building</small></span><span aria-hidden="true">01</span></a>
            <a href="#movieflix"><span className="index-icon icon-peach" aria-hidden="true">▷</span><span><strong>MovieFlix</strong><small>Live frontend demo</small></span><span aria-hidden="true">02</span></a>
            <a href="#bizdwaar"><span className="index-icon icon-lavender" aria-hidden="true">✳</span><span><strong>Bizdwaar</strong><small>AI product case study</small></span><span aria-hidden="true">03</span></a>
            <div className="index-proof"><strong>40<span>%</span></strong><p>fewer API calls after a state-management refactor at NatWest.</p></div>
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
                <Tags label="MovieFlix technologies" items={['React', 'TypeScript', 'Sass']} />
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
              <Tags label="Bizdwaar technologies" items={['Claude API', 'React', 'Node.js', 'Express']} />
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
          <p className="section-intro">From reusable UI at Deqode to frontend performance, accessibility, and sign-in at NatWest.</p>
          <article className="career-card" aria-labelledby="natwest-title">
            <header className="career-header">
              <div>
                <p className="eyebrow">SEP 2022 TO PRESENT</p>
                <h3 id="natwest-title">NatWest Group</h3>
                <p className="career-title">Senior Software Engineer</p>
              </div>
              <p className="promotion">Promoted in 2025</p>
            </header>
            <div className="career-grid">
              <div className="career-detail">
                <h4>Carbon Planner</h4>
                <p>Built responsive React and TypeScript components for a carbon emissions tracker, helping cut page load time by <strong>30%</strong>.</p>
              </div>
              <div className="career-detail">
                <h4>Frontend performance</h4>
                <p>Refactored shared state with React Context and Redux, reducing redundant API requests by <strong>40%</strong>.</p>
              </div>
              <div className="career-detail">
                <h4>Single sign-on</h4>
                <p>Built a micro-frontend that lets users sign in to third-party applications through a shared login flow.</p>
              </div>
              <div className="career-detail">
                <h4>Accessibility & team practices</h4>
                <p>Improved keyboard and screen-reader access, mentored junior engineers, and wrote technical documentation to share how features worked.</p>
              </div>
            </div>
            <Tags label="NatWest technologies" items={['React', 'TypeScript', 'Redux', 'React Context', 'Micro-frontends', 'NVDA']} />
          </article>
          <article className="career-card career-deqode" aria-labelledby="deqode-title">
            <header className="career-header">
              <div>
                <p className="eyebrow">JAN 2021 TO SEP 2022</p>
                <h3 id="deqode-title">Deqode</h3>
                <p className="career-title">Solution Engineer</p>
                <p className="career-note">Started as an intern in January 2021 and moved into the Solution Engineer role in June.</p>
              </div>
              <p className="promotion">Rockstar Award · Frontend · 2021–22</p>
            </header>
            <div className="career-grid">
              <div className="career-detail">
                <h4>Reusable UI</h4>
                <p>Built a Storybook library so shared React components could be developed and reviewed in isolation.</p>
              </div>
              <div className="career-detail">
                <h4>Fintech calculator</h4>
                <p>Built a React tool that calculates available financing from a home’s value and charts the results returned by the API.</p>
              </div>
              <div className="career-detail">
                <h4>Sign-in &amp; error monitoring</h4>
                <p>Integrated Auth0 for sign-in and Sentry to capture frontend errors.</p>
              </div>
              <div className="career-detail">
                <h4>App structure &amp; state</h4>
                <p>Worked in a shared Lerna monorepo and integrated Redux to manage application state.</p>
              </div>
            </div>
            <Tags label="Deqode technologies" items={['React', 'Redux', 'Storybook', 'Auth0', 'Sentry', 'Lerna']} />
          </article>
        </section>

        <section className="wrap skills" id="skills" aria-labelledby="skills-title">
          <p className="eyebrow">03 / TECH STACK</p>
          <h2 id="skills-title">What I work with.</h2>
          <div className="strengths">
            {skillGroups.map(item => (
              <article key={item.id} className={`skill-card skill-${item.id}`}>
                <p className="eyebrow">{item.number}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <Tags label={`${item.title} skills`} items={item.tags} />
                {item.id === 'ai' && <a className="text-link" href="#bizdwaar">See the Bizdwaar walkthrough <span aria-hidden="true">↗</span></a>}
              </article>
            ))}
          </div>
        </section>

        <section className="contact wrap" id="contact" aria-labelledby="contact-title">
          <div><p className="eyebrow">04 / CONTACT</p><h2 id="contact-title">Let’s talk frontend.</h2><p>Reach out about frontend engineering roles or the projects here.</p></div>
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
