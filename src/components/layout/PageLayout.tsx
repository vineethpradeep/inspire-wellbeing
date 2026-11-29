import type { ReactNode } from 'react';
import type { ChromeContent } from '@/services/content/content.service';
import { Footer } from './Footer';
import { Header } from './Header';

export function PageLayout({ chrome, children }: { chrome: ChromeContent; children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <Header name={chrome.site.name} navigation={chrome.navigation} cta={chrome.headerCta} social={chrome.footer.social} />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer chrome={chrome} />
    </>
  );
}
