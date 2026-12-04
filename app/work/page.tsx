import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Selected Work | Ryan Webb',
  alternates: { canonical: '/' },
  robots: { index: false, follow: true },
};

export default function WorkIndex() {
  return (
    <main className="section-shell utility-page" id="main-content" tabIndex={-1}>
      <meta httpEquiv="refresh" content="0;url=/#work" />
      <h1>Selected work</h1>
      <Link className="text-link" href="/#work">View selected work <span aria-hidden="true">→</span></Link>
    </main>
  );
}
