import type { DirectoryGroup } from "@/content/types";
import type { Ui } from "@/content/en/ui";
import { isDraftPath, isVisiblePath } from "@/lib/visible";
import { isPreview } from "@/config/site";
import { Icon } from "./Icon";
import { StartDirectory } from "./StartDirectory";

/** A long list of links in groups, with a filter. Groups are either open, with jump links, or folded. */
export function Directory({ groups, filter, folded, text }: { groups: DirectoryGroup[]; filter: string; folded?: boolean; text: Ui["directory"] }) {
  const shown = groups.map((group) => ({ ...group, items: group.items.filter((item) => isVisiblePath(item.path)) })).filter((group) => group.items.length > 0);
  const list = (group: DirectoryGroup) => (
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
  );
  return (
    <div className="directory" data-directory>
      {!folded && (
        <ul className="tags also">
          {shown.map((group) => (
            <li key={group.id}>
              <a href={`#${group.id}`}>
                {group.title} ({group.items.length})
              </a>
            </li>
          ))}
        </ul>
      )}
      <div className="directory-filter field" hidden>
        <label htmlFor="directory-filter">{filter}</label>
        <input id="directory-filter" type="search" autoComplete="off" />
        <p role="status" data-none={text.none} data-found={text.found} />
      </div>
      {shown.map((group) =>
        folded ? (
          <details key={group.id} id={group.id} className="directory-group" data-group>
            <summary>
              {group.icon && <Icon name={group.icon} />}
              <span>
                <h3>{group.title}</h3>
                {group.text}
              </span>
              <span className="count">{group.items.length}</span>
            </summary>
            {list(group)}
          </details>
        ) : (
          <section key={group.id} id={group.id} data-group>
            <h3>{group.title}</h3>
            {list(group)}
          </section>
        ),
      )}
      <StartDirectory />
    </div>
  );
}
