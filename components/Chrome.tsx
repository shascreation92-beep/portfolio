import { business, contact } from "@/config/facts";
import { analyticsId } from "@/config/analytics";
import { isPreview, site } from "@/config/site";
import type { Ui } from "@/content/en/ui";
import { isVisiblePath } from "@/lib/visible";
import { Consent } from "./Consent";
import { Logo } from "./Logo";
import { Pending } from "./gates";
import { Menu } from "./Menu";
import { NewsletterForm } from "./NewsletterForm";

export function Header({ ui, path }: { ui: Ui; path: string }) {
  return (
    <header className="site-header">
      {isPreview && <p className="preview-bar">Preview. Not live, and hidden from search engines. Marked items still need real content.</p>}
      <div className="wrap">
        <a href="/" aria-label={`${site.name}, ${ui.home.toLowerCase()}`}>
          <Logo id="logo-top" />
        </a>
        <Menu ui={ui} path={path} />
        <a className="button brand" href="/contact/">
          {ui.navButton}
        </a>
      </div>
    </header>
  );
}

export function Footer({ ui }: { ui: Ui }) {
  const { footer } = ui;
  const list = (items: { label: string; path: string }[]) => (
    <ul>
      {items.filter((item) => isVisiblePath(item.path)).map((item) => (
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
          <Logo id="logo-foot" />
          <p>{site.summary}</p>
          {contact.email ? <a href={`mailto:${contact.email}`}>{contact.email}</a> : <Pending what="business email" />}
          {business.registeredName ? <p>{business.registeredName}</p> : <Pending what="registered business name" />}
          {business.city && (
            <p>
              {footer.basedIn} {business.city}, {business.country.name}
            </p>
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
      <div className="wordmark" aria-hidden="true" data-name={site.name} />
    </footer>
  );
}
