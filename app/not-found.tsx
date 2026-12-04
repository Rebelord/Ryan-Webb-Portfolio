import Link from 'next/link';
import ThemeToggle from './theme-toggle';

export default function NotFound() {
  return (
    <>
      <header className="privacy-header section-shell">
        <Link className="brand" href="/" aria-label="Ryan Webb, home">
          <span className="brand-mark">RW</span>
          <span>Ryan Webb</span>
        </Link>
        <div className="header-actions">
          <ThemeToggle />
        </div>
      </header>
      <main className="section-shell utility-page" id="main-content" tabIndex={-1}>
        <p className="eyebrow">404</p>
        <h1>Page not found.</h1>
        <p>The page may have moved or the address may have changed.</p>
        <div className="utility-links">
          <Link className="text-link" href="/">Back to home <span aria-hidden="true">→</span></Link>
          <Link className="text-link" href="/#work">View selected work <span aria-hidden="true">→</span></Link>
        </div>
      </main>
    </>
  );
}
