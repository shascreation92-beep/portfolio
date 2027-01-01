import type { DirectoryGroup } from "@/content/types";
import type { Ui } from "@/content/en/ui";
import { isDraftPath, isVisiblePath } from "@/lib/visible";
import { isPreview } from "@/config/site";
import { StartDirectory } from "./StartDirectory";

/** A long list of links in groups, with jump links and a filter. */
export function Directory({ groups, filter, text }: { groups: DirectoryGroup[]; filter: string; text: Ui["directory"] }) {
  const shown = groups.map((group) => ({ ...group, items: group.items.filter((item) => isVisiblePath(item.path)) })).filter((group) => group.items.length > 0);
  return (
    <div className="directory" data-directory>
      <ul className="tags also">
        {shown.map((group) => (
          <li key={group.id}>
            <a href={`#${group.id}`}>
              {group.title} ({group.items.length})
            </a>
          </li>
        ))}
      </ul>
      <div className="directory-filter field" hidden>
        <label htmlFor="directory-filter">{filter}</label>
        <input id="directory-filter" type="search" autoComplete="off" />
        <p role="status" data-none={text.none} data-found={text.found} />
      </div>
      {shown.map((group) => (
        <section key={group.id} id={group.id} data-group>
          <h3>{group.title}</h3>
          <ul className="directory-list">
            {group.items.map((item) => (
              <li key={item.path} data-item>
                <a href={item.path}>
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </a>
                {isPreview && isDraftPath(item.path) && <span className="draft">{text.draft}</span>}
              </li>
            ))}
          </ul>
        </section>
      ))}
      <StartDirectory />
    </div>
  );
}
