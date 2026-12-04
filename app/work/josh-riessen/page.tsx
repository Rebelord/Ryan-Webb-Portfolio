import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import ThemeToggle from '../../theme-toggle';
import NextProject from '../next-project';

export const metadata: Metadata = {
  title: 'Josh Riessen Portfolio Case Study | Ryan Webb',
  description:
    'How Ryan Webb designed and implemented a responsive portfolio for multidisciplinary creative Josh Riessen, from the first role-specific concepts through a unified interactive index.',
  alternates: { canonical: '/work/josh-riessen/' },
  openGraph: {
    title: 'Josh Riessen Portfolio Case Study | Ryan Webb',
    description:
      'A collaborative portfolio project connecting art direction, responsive design, and front-end implementation.',
    url: '/work/josh-riessen/',
    images: ['/projects/josh-riessen/launched-homepage.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Josh Riessen Portfolio Case Study | Ryan Webb',
    description:
      'A collaborative portfolio project connecting art direction, responsive design, and front-end implementation.',
    images: ['/projects/josh-riessen/launched-homepage.jpg'],
  },
};

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <span aria-hidden="true" className={diagonal ? 'arrow diagonal' : 'arrow'}>
      →
    </span>
  );
}

const projectPhases = [
  {
    title: 'Reference and frame',
    copy: 'Josh shared reference websites to establish the first version’s art direction and the kinds of creative roles the portfolio needed to support.',
  },
  {
    title: 'Design the first system',
    copy: 'I translated those references into role-specific concepts, a supporting design system, and presentations for creative direction and product work.',
  },
  {
    title: 'Consolidate the direction',
    copy: 'For Version 2, Josh supplied more direct visual and layout direction. Together, we moved the work into one typographic index.',
  },
];

export default function JoshRiessenCaseStudy() {
  return (
    <main className="case-study case-study--josh">
      <header className="site-header">
        <Link className="brand" href="/" aria-label="Ryan Webb, home">
          <span className="brand-mark">RW</span>
          <span>Ryan Webb</span>
        </Link>

        <nav aria-label="Primary navigation">
          <Link href="/#work">Work</Link>
          <Link href="/#about">About</Link>
          <Link href="/#contact">Contact</Link>
        </nav>

        <div className="header-actions">
          <ThemeToggle />
          <Link className="header-link" href="/#work">
            All work <Arrow diagonal />
          </Link>
        </div>
      </header>

      <article>
        <header className="case-hero section-shell">
          <p className="case-label">Collaborative portfolio website</p>
          <div className="case-hero-grid">
            <div>
              <p className="eyebrow">Web design &amp; front-end development · 2026</p>
              <h1>Josh Riessen</h1>
            </div>
            <p className="case-deck">
              Giving a multidisciplinary creative one memorable place to share
              fashion, art, and creative-direction work.
            </p>
          </div>

          <dl className="case-meta case-meta--balanced">
            <div><dt>My contribution</dt><dd>Version 1 concepts and design system · Responsive implementation · Interaction design · Front-end architecture · QA and release</dd></div>
            <div><dt>Collaborator</dt><dd>Josh Riessen · Art direction, Version 2 layout direction, content, imagery, and video</dd></div>
            <div><dt>Platform &amp; tools</dt><dd>Responsive web · React · TypeScript · Figma · Hostinger</dd></div>
            <div>
              <dt>Live portfolio</dt>
              <dd>
                <a className="text-link" href="https://portfolio.clash.black/">
                  Visit Josh’s portfolio <Arrow diagonal />
                </a>
              </dd>
            </div>
          </dl>

          <figure className="case-hero-media josh-media">
            <Image
              src="/projects/josh-riessen/launched-homepage.jpg"
              alt="Josh Riessen’s launched dark portfolio homepage with oversized Fashion, Art, Creative, About, and Contact headings"
              width={1280}
              height={720}
              priority
              unoptimized
            />
            <figcaption>The launched Version 2 organizes Josh’s disciplines as one closely stacked, interactive typographic index.</figcaption>
          </figure>
        </header>

        <section className="case-section section-shell case-overview" data-reveal="section">
          <div className="case-section-title">
            <p className="eyebrow">01 / The brief</p>
            <h2>One body of work. Several creative identities.</h2>
          </div>
          <div className="case-prose">
            <p className="case-lead">
              Josh needed a portfolio that could represent work across fashion,
              graphic art, and creative direction without flattening those disciplines.
            </p>
            <p>
              The first concepts approached that problem through presentations tailored
              to different roles. The second version reframed it as one expressive index,
              letting visitors move directly into a discipline, project, or piece of media.
            </p>
          </div>
          <ol className="josh-brief-phases" role="list">
            {projectPhases.map((phase) => (
              <li key={phase.title}>
                <h3>{phase.title}</h3>
                <p>{phase.copy}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="case-section case-section--ink">
          <div className="section-shell" data-reveal="section">
            <div className="case-section-title">
              <p className="eyebrow">02 / Design evolution</p>
              <h2>Preserve the work while changing the way into it.</h2>
            </div>
            <div className="case-prose">
              <p className="case-lead">
                Version 1 established a flexible design foundation. Version 2 made
                Josh’s own visual direction the dominant experience.
              </p>
              <p>
                The final structure uses oversized type as navigation and keeps the
                interface nearly monochrome so the portfolio imagery supplies the color.
                Categories expand in place, project links retain browser history, and
                direct URLs preserve enough state for a specific project to be shared.
              </p>
            </div>
            <div className="case-actions">
              <a
                className="text-link"
                href="https://www.figma.com/design/bA4IYMEynEYwceiyp41oNG"
                target="_blank"
                rel="noreferrer"
              >
                View the Version 1 explorations in Figma <Arrow diagonal />
              </a>
            </div>
          </div>
        </section>

        <section className="case-section section-shell decision-story" data-reveal="section">
          <div className="decision-copy">
            <p className="eyebrow">03 / Translation to code</p>
            <h2>Keep the composition expressive and the interaction dependable.</h2>
            <p className="case-lead">
              The implementation had to respect a tightly composed art direction
              without becoming fragile outside one desktop screenshot.
            </p>
            <p>
              I translated Josh’s layout into a responsive system with viewport-aware
              typography, accordion navigation, shareable URL state, keyboard operation,
              reduced-motion behavior, light and dark modes, and mobile layouts that let
              short screens scroll instead of compressing the interface beyond recognition.
            </p>
            <div className="decision-note">
              <span>Implementation principle</span>
              Keep the visual gesture intact, then make its behavior resilient across input methods and viewport sizes.
            </div>
          </div>
          <figure className="case-media josh-media">
            <Image
              src="/projects/josh-riessen/launched-homepage.jpg"
              alt="The responsive typographic index used for Josh Riessen’s launched portfolio"
              width={1280}
              height={720}
              unoptimized
            />
            <figcaption>CSS-owned viewport fitting keeps the complete title and annotation compositions readable before hydration.</figcaption>
          </figure>
        </section>

        <section className="results-strip section-shell" aria-label="Josh Riessen portfolio system scope" data-reveal="stagger">
          <div><strong>5</strong><span>Primary sections</span></div>
          <div><strong>1</strong><span>Unified portfolio</span></div>
          <div><strong>URL</strong><span>Shareable project state</span></div>
          <div><strong>2</strong><span>Accessible themes</span></div>
        </section>

        <section className="case-section section-shell" data-reveal="section">
          <div className="gallery-heading">
            <div>
              <p className="eyebrow">04 / Mixed-media system</p>
              <h2>Let Josh’s work provide the color.</h2>
            </div>
            <p>
              Proportional galleries preserve the supplied crops and aspect ratios.
              Images and video share one viewer with lazy loading, explicit loading
              feedback, keyboard navigation, swipe support, and media that pauses when
              it is closed or moved out of view.
            </p>
          </div>
          <div className="case-gallery josh-gallery" data-reveal="stagger">
            <figure>
              <Image
                src="/projects/josh-riessen/art-detail.webp"
                alt="Graphic artwork featuring oversized lettering and a stylized green fish"
                width={951}
                height={789}
                unoptimized
              />
              <figcaption>Josh’s supplied artwork remains the focus; the interface stays visually quiet.</figcaption>
            </figure>
            <figure>
              <Image
                src="/projects/josh-riessen/thank-you-campaign.webp"
                alt="Colorful mixed-media mural from Josh Riessen’s Thank You campaign work"
                width={960}
                height={778}
                unoptimized
              />
              <figcaption>Still from the Thank You campaign video, featured in Josh’s live gallery.</figcaption>
            </figure>
            <figure className="gallery-tall">
              <Image
                src="/projects/josh-riessen/grizzly-detail.webp"
                alt="Close-up apparel detail featuring a turquoise Grizzly bear mark"
                width={640}
                height={618}
                unoptimized
              />
              <figcaption>Fashion imagery retains its original proportion rather than being forced into uniform cards.</figcaption>
            </figure>
          </div>
        </section>

        <section className="case-section case-section--reflection">
          <div className="section-shell case-closing" data-reveal="section">
            <div>
              <p className="eyebrow">Reflection</p>
              <h2>Direction can shift without losing the work underneath.</h2>
            </div>
            <div>
              <p className="case-lead">
                The strongest result came from treating each version as a useful
                stage rather than forcing the first idea to become the final answer.
              </p>
              <p>
                Version 1 clarified the audiences, content, and reusable system. Version 2
                gave Josh more direct authorship over the site’s visual character. My role
                shifted toward translating that direction into a robust product and making
                the expressive layout work across real browsers, screens, and interaction modes.
              </p>
            </div>
          </div>
        </section>
      </article>

      <NextProject
        eyebrow="Continue exploring"
        href="/work/applykit/"
        summary="A private, local-first macOS product designed to make job-search decisions calmer, clearer, and easier to act on."
        title="ApplyKit"
        tone="blue"
      />

      <footer className="site-footer section-shell">
        <Link className="footer-brand" href="/">Ryan Webb</Link>
        <p>Designer and developer building thoughtful digital experiences.</p>
        <div className="social-links">
          <Link href="/#work">All work</Link>
          <a href="https://www.linkedin.com/in/ryandwebb" target="_blank" rel="noreferrer">LinkedIn</a>
          <Link href="/#contact">Contact</Link>
        </div>
        <p className="copyright">© 2026 Ryan Webb</p>
      </footer>
    </main>
  );
}
