import { catalog, menuColumns, type CatalogId } from "@/content/en/catalog";
import type { Ui } from "@/content/en/ui";
import { isDraft, shownProblems, shownServices } from "@/lib/services";
import { MenuPanel } from "./MenuPanel";

/** The home page lists every problem. The menu has room for the first few. */
const menuProblems = 6;

const ids = Object.keys(catalog) as CatalogId[];

/** One menu for every screen size: the panel holds all services, and on small screens the other pages too. */
export function Menu({ ui, path }: { ui: Ui; path: string }) {
  const pageLinks = ui.nav.map((item) => (
    <a key={item.path} href={item.path} aria-current={item.path === path ? "page" : undefined}>
      {item.label}
    </a>
  ));
  const shown = shownServices(ids);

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
        <div className="wrap menu-columns">
          <div className="menu-pages small-only">{pageLinks}</div>
          {menuColumns.map((column) => {
            const items = shown.filter((id) => catalog[id].column === column);
            return items.length > 0 ? (
              <div key={column}>
                <p className="menu-title">{column}</p>
                <ul>
                  {items.map((id) => (
                    <li key={id}>
                      <a href={catalog[id].path} aria-current={catalog[id].path === path ? "page" : undefined}>
                        <strong>
                          {catalog[id].name}
                          {isDraft(id) && <span className="draft">{ui.draft}</span>}
                        </strong>
                        <span>{catalog[id].line}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null;
          })}
          <div className="menu-problems">
            <p className="menu-title">{ui.problemsTitle}</p>
            <ul>
              {shownProblems().slice(0, menuProblems).map((problem) => (
                <li key={problem.text}>
                  <a href={catalog[problem.to].path}>{problem.text}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </MenuPanel>
      <div className="page-links wide-only">{pageLinks}</div>
    </nav>
  );
}
