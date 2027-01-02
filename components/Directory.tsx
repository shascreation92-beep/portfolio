import type { DirectoryCards, DirectoryGroup } from "@/content/types";
import type { Ui } from "@/content/en/ui";
import { isDraftPath, isVisiblePath } from "@/lib/visible";
import { isPreview } from "@/config/site";
import { Icon, type IconName } from "./Icon";
import { StartDirectory } from "./StartDirectory";

function CardFace({ icon, count, unit, title, text }: { icon?: IconName; count: number; unit: string; title: string; text?: string }) {
  return (
    <>
      {icon && <Icon name={icon} />}
      <span className="topic-count">
        <b>{count}</b> {unit}
      </span>
      <h3>{title}</h3>
      {text && <span className="topic-text">{text}</span>}
    </>
  );
}

/** A long list of links in groups, with a filter. Groups are either open, with jump links, or cards that open below their row. */
export function Directory({ groups, filter, cards, text }: { groups: DirectoryGroup[]; filter: string; cards?: DirectoryCards; text: Ui["directory"] }) {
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
      {!cards && (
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
      {cards ? (
        <div className="topics">
          {shown.map((group) => (
            <details key={group.id} className="topic" data-group>
              <summary id={group.id} className="topic-card">
                <CardFace icon={group.icon} count={group.items.length} unit={cards.unit[group.items.length === 1 ? 0 : 1]} title={group.title} text={group.text} />
              </summary>
              <div className="topic-list">
                <p className="topic-name">{group.title}</p>
                {list(group)}
              </div>
            </details>
          ))}
          <a className="topic-card topic-extra" href={cards.extra.path}>
            <CardFace {...cards.extra} />
          </a>
        </div>
      ) : (
        shown.map((group) => (
          <section key={group.id} id={group.id} data-group>
            <h3>{group.title}</h3>
            {list(group)}
          </section>
        ))
      )}
      <StartDirectory />
    </div>
  );
}
