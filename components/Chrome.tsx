import { business, contact } from "@/config/facts";
import { analyticsId } from "@/config/analytics";
import { isPreview, site } from "@/config/site";
import type { Ui } from "@/content/en/ui";
import { Consent } from "./Consent";
import { Pending } from "./gates";
import { NewsletterForm } from "./NewsletterForm";

function Logo() {
  return (
    <span className="logo">
      <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
        <path d="M5 27V13a8 8 0 0 1 8-8h6a8 8 0 0 1 0 16h-6" fill="none" stroke="currentColor" strokeWidth="6" />
      </svg>
      {site.name}
    </span>
  );
}

export function Header({ ui, path }: { ui: Ui; path: string }) {
  const links = ui.nav.map((item) => (
    <a key={item.path} href={item.path} aria-current={item.path === path ? "page" : undefined}>
      {item.label}
    </a>
  ));
  return (
    <header className="site-header">
      {isPreview && <p className="preview-bar">Preview. Not live, and hidden from search engines. Marked items still need real content.</p>}
      <div className="wrap">
        <a href="/" aria-label={`${site.name}, ${ui.home.toLowerCase()}`}>
          <Logo />
        </a>
        <nav className="wide-nav" aria-label={ui.mainNav}>
          {links}
        </nav>
        <a className="button quiet" href="/contact/">
          {ui.navButton}
        </a>
        <details className="small-nav">
          <summary>{ui.menu}</summary>
          <nav aria-label={ui.mainNav}>{links}</nav>
        </details>
      </div>
    </header>
  );
}

export function Footer({ ui }: { ui: Ui }) {
  const { footer } = ui;
  const list = (items: { label: string; path: string }[]) => (
    <ul>
      {items.map((item) => (
        <li key={item.path}>
          <a href={item.path}>{item.label}</a>
        </li>
      ))}
    </ul>
  );
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="about">
          <Logo />
          <p>{site.summary}</p>
          {contact.email ? <a href={`mailto:${contact.email}`}>{contact.email}</a> : <Pending what="business email" />}
          {business.registeredName && business.city ? (
            <p>
              {business.registeredName}, {business.city}
            </p>
          ) : (
            <Pending what="registered business name and city" />
          )}
          {business.socialProfiles.length > 0 && (
            <ul>
              {business.socialProfiles.map((profile) => (
                <li key={profile.url}>
                  <a href={profile.url} rel="me">
                    {profile.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <nav aria-label={footer.services}>
          <h2>{footer.services}</h2>
          {list(footer.servicesLinks)}
        </nav>
        <nav aria-label={footer.company}>
          <h2>{footer.company}</h2>
          {list(footer.companyLinks)}
          {analyticsId && <Consent id={analyticsId} text={ui.cookies} reopen={footer.cookieChoice} />}
        </nav>
        <NewsletterForm text={ui.newsletter} sending={ui.form.sending} />
      </div>
    </footer>
  );
}
