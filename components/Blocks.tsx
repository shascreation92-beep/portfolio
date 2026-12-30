import { claimLabels, claims, answerLabels, answers, services } from "@/config/facts";
import { isPreview } from "@/config/site";
import type { Block, Question } from "@/content/types";
import { ui } from "@/content/en/ui";
import { priceIsVisible, priceLabel } from "@/lib/prices";
import { Pending, Price } from "./gates";
import { GradientText } from "./Heading";
import { Icon } from "./Icon";
import { SampleBlock } from "./Sample";

function resolveAnswer(item: Question): { text: string | null; pending: string | null } {
  if (typeof item.a !== "string") {
    const value = answers[item.a.needs];
    return value ? { text: item.a.text(value), pending: null } : { text: null, pending: answerLabels[item.a.needs] };
  }
  const waiting = item.claim && !claims[item.claim];
  return { text: item.a, pending: waiting ? claimLabels[item.claim!] : null };
}

export function BlockView({ block }: { block: Block }) {
  switch (block.kind) {
    case "prose":
      if (block.ready === false && !isPreview) return null;
      return (
        <section className="block prose">
          <h2>
            <GradientText text={block.heading} />
          </h2>
          <div className="body">{block.body}</div>
        </section>
      );

    case "links":
      return (
        <section className="block links-block">
          <h2>
            <GradientText text={block.heading} />
          </h2>
          <div className="body">
            {block.intro && <p>{block.intro}</p>}
            <ul className={block.wideFirst ? "cards bento" : "cards"}>
              {block.items.map((item) => (
                <li key={item.path}>
                  <Icon name={item.icon} />
                  <h3>
                    <a href={item.path}>{item.title}</a>
                  </h3>
                  <p>{item.text}</p>
                  {item.price && (
                    <p className="small">
                      <Price id={item.price} currency="usd" />
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      );

    case "cards":
      return (
        <section className="block cards-block" id={block.id}>
          <h2>
            <GradientText text={block.heading} />
          </h2>
          <div className="body">
            {block.intro && <p>{block.intro}</p>}
            <ul className="cards">
              {block.items.map((item) => (
                <li key={item.title} id={item.id}>
                  <Icon name={item.icon} />
                  <h3>{item.path ? <a href={item.path}>{item.title}</a> : item.title}</h3>
                  <p>{item.text}</p>
                  {item.points && (
                    <ul className="points">
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                  {item.tools && (
                    <ul className="tags" aria-label={ui.tools}>
                      {item.tools.map((tool) => (
                        <li key={tool}>{tool}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      );

    case "table":
      return (
        <section className="block table-block">
          <h2>
            <GradientText text={block.heading} />
          </h2>
          <div className="body">
            {block.intro && <p>{block.intro}</p>}
            <Table head={block.head} rows={block.rows} />
            {block.after}
          </div>
        </section>
      );

    case "scope":
      return (
        <section className="block scope-block">
          <h2>
            <GradientText text={block.heading} />
          </h2>
          <div className="body scope">
            <div>
              <h3>{ui.included}</h3>
              <ul className="yes">
                {block.included.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>{ui.notIncluded}</h3>
              <ul className="no">
                {block.excluded.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      );

    case "steps":
      return (
        <section className="block steps-block">
          <h2>
            <GradientText text={block.heading} />
          </h2>
          <div className="body">
            {block.intro && <p>{block.intro}</p>}
            <ol className="steps">
              {block.steps.map((step) => (
                <li key={step.title}>
                  <span className="when">{step.when}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      );

    case "prices": {
      const visible = block.ids.filter(priceIsVisible);
      const both = block.currency === "both";
      const currency = block.currency === "gbp" ? "gbp" : "usd";
      return (
        <section className="block prices-block" id="prices">
          <h2>
            <GradientText text={block.heading} />
          </h2>
          <div className="body">
            {visible.length > 0 ? (
              <>
                {block.intro && <p>{block.intro}</p>}
                <Table
                  head={[ui.priceTable.service, ...(both ? ["USA", "UK"] : [ui.priceTable.price]), ui.priceTable.covers]}
                  rows={visible.map((id) => [
                    <strong key="name">{services[id].name}</strong>,
                    ...(both
                      ? [<Price key="usd" id={id} currency="usd" />, priceLabel(id, "gbp")]
                      : [<Price key="price" id={id} currency={currency} />]),
                    services[id].covers,
                  ])}
                />
              </>
            ) : (
              <p>{ui.priceOnRequest}</p>
            )}
            {block.after}
          </div>
        </section>
      );
    }

    case "proof":
      // There is no verified proof yet, so the live site has no proof section.
      return isPreview ? (
        <section className="block proof-block">
          <h2>
            <GradientText text={block.heading} />
          </h2>
          <div className="body samples">
            {block.samples.map((id) => (
              <SampleBlock key={id} id={id} />
            ))}
          </div>
        </section>
      ) : null;

    case "faq": {
      const items = block.items
        .map((item) => ({ q: item.q, ...resolveAnswer(item) }))
        .filter((item) => isPreview || !item.pending);
      return items.length > 0 ? (
        <section className="block faq-block">
          <h2>
            <GradientText text={block.heading} />
          </h2>
          <div className="body faq">
            {items.map((item) => (
              <div key={item.q}>
                <h3>{item.q}</h3>
                {item.text && <p>{item.text}</p>}
                {item.pending && <Pending what={item.pending} />}
              </div>
            ))}
          </div>
        </section>
      ) : null;
    }
  }
}

function Table({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) {
  return (
    <table className="stack">
      <thead>
        <tr>
          {head.map((cell) => (
            <th key={cell} scope="col">
              {cell}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, index) => (
          <tr key={index}>
            {row.map((cell, column) => (
              <td key={head[column]} data-label={head[column]}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
