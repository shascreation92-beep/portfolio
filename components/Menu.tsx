import { catalog, mainServices } from "@/content/en/catalog";
import type { Ui } from "@/content/en/ui";
import { shownServices } from "@/lib/services";
import { isVisiblePath } from "@/lib/visible";
import { Icon } from "./Icon";
import { MenuPanel } from "./MenuPanel";

/** One menu for every screen size: the main services, a link to all of them, and on small screens the other pages too. */
export function Menu({ ui, path }: { ui: Ui; path: string }) {
  const current = (target: string) => (target === path ? "page" : undefined);
  const pageLinks = ui.nav.filter((item) => isVisiblePath(item.path)).map((item) => (
    <a key={item.path} href={item.path} aria-current={current(item.path)}>
      {item.label}
    </a>
  ));

  return (
    <nav className="main-nav" aria-label={ui.mainNav}>
      <MenuPanel
        label={
          <>
            <span className="wide-only">{ui.servicesMenu}</span>
            <span className="small-only">{ui.menu}</span>
          </>
        }
      >
        <div className="wrap menu-layout">
          <div className="menu-pages small-only">{pageLinks}</div>
          <div>
            <p className="menu-title small-only">{ui.servicesMenu}</p>
            <ul className="menu-services">
              {shownServices(mainServices).map((id) => (
                <li key={id}>
                  <a href={catalog[id].path} aria-current={current(catalog[id].path)}>
                    <Icon name={catalog[id].icon} />
                    <span>
                      <strong>{catalog[id].name}</strong>
                      <span className="menu-line">{catalog[id].line}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <a className="menu-all" href="/services/" aria-current={current("/services/")}>
              {ui.allServices}
            </a>
          </div>
          <a className="menu-tools wide-only" href="/tools/">
            <Icon name="tool" />
            <strong>{ui.menuTools.title}</strong>
            <span>{ui.menuTools.text}</span>
            <span className="menu-go">{ui.menuTools.link}</span>
          </a>
        </div>
      </MenuPanel>
      <div className="page-links wide-only">{pageLinks}</div>
    </nav>
  );
}
