import { Fragment, type ReactNode } from "react";
import { answerLabels, answers, brands, claimLabels, claims, services } from "@/config/facts";
import { isPreview } from "@/config/site";
import { catalog, extras, type ExtraId } from "@/content/en/catalog";
import type { Block, Gated, Question } from "@/content/types";
import { ui } from "@/content/en/ui";
import { priceIsVisible, priceLabel } from "@/lib/prices";
import { isDraftPath, isVisiblePath } from "@/lib/visible";
import { confirmedPrice, isDraft, isExtraShown, shownProblems, shownServices } from "@/lib/services";
import { Pending, Price } from "./gates";
import { GradientText } from "./Heading";
import { Icon } from "./Icon";
import { CardPicture, MosaicPicture, PagePicture } from "./Picture";
import { LeadCalculator } from "./LeadCalculator";
import { ResultCard } from "./ResultCard";
import { SampleBlock } from "./Sample";
import { SelfCheck } from "./SelfCheck";
import { SeoChecker } from "./SeoChecker";
import { SpeedChecker } from "./SpeedChecker";
import { Table } from "./Table";
import { ToolForm } from "./ToolForm";
import { Directory } from "./Directory";

interface Resolved {
  text: string | null;
  pending: string | null;
}

export function resolve(item: Gated): Resolved {
  if (typeof item === "string") return { text: item, pending: null };
  const value = item.needs ? answers[item.needs] : "";
  if (item.needs && !value) return { text: typeof item.text === "string" ? item.text : null, pending: answerLabels[item.needs] };
  const text = typeof item.text === "string" ? item.text : item.text(value ?? "");
  return { text, pending: item.claim && !claims[item.claim] ? claimLabels[item.claim] : null };
}

const resolveAnswer = ({ a, claim }: Question) => resolve(typeof a === "string" ? { text: a, claim } : a);

/** Production leaves out everything that still waits for an answer. */
const canShow = (item: Resolved) => isPreview || !item.pending;

function Section({ className, id, heading, children }: { className: string; id?: string; heading: string; children: ReactNode }) {
  return (
    <section className={`block ${className}`} id={id}>
      <h2>
        <GradientText text={heading} />
      </h2>
      {children}
    </section>
  );
}

function GatedList({ items, className }: { items: Gated[]; className: string }) {
  return (
    <ul className={className}>
      {items
        .map(resolve)
        .filter(canShow)
        .map((item) => (
          <li key={item.text ?? item.pending}>
            {item.text} {item.pending && <Pending what={item.pending} />}
          </li>
        ))}
    </ul>
  );
}

/** Title and text of a smaller service, or nothing when it may not show yet. */
export function Extra({ id, icon }: { id: ExtraId; icon?: boolean }) {
  const item = extras[id];
  const text = resolve(item.text);
  return (
    <>
      {icon && <Icon name={item.icon} />}
      <h3>{item.title}</h3>
      {text.text && <p>{text.text}</p>}
      {text.pending && <Pending what={text.pending} />}
      {item.status === "draft" && <span className="draft">{ui.draft}</span>}
    </>
  );
}

export const canShowExtra = (id: ExtraId) => isExtraShown(id) && canShow(resolve(extras[id].text));

export function BlockView({ block }: { block: Block }) {
  switch (block.kind) {
    case "prose":
      if (block.ready === false && !isPreview) return null;
      return (
        <Section className="prose" id={block.id} heading={block.heading}>
          <div className="body">{block.body}</div>
        </Section>
      );

    case "brands": {
      const shown = brands.filter((brand) => brand.confirmed || isPreview);
      if (shown.length === 0) return null;
      const waiting = shown.filter((brand) => !brand.confirmed).length;
      return (
        <Section className="brands-block" heading={block.heading}>
          <div className="body">
            <p>{block.intro}</p>
            <ul className="brands">
              {shown.map((brand) => (
                <li key={brand.name}>
                  <strong>{brand.name}</strong>
                  <span>{brand.trade}</span>
                  <ul>
                    {brand.work.map((job) => (
                      <li key={job.label}>{job.path ? <a href={job.path}>{job.label}</a> : job.label}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
            {waiting > 0 && <Pending what={`that we may name each brand (${waiting} open)`} />}
          </div>
        </Section>
      );
    }

    case "links":
      return (
        <Section className="links-block" heading={block.heading}>
          <div className="body">
            {block.intro && <p>{block.intro}</p>}
            <ul className={block.mosaic ? "cards mosaic" : "cards"}>
              {block.items.filter((item) => isVisiblePath(item.path)).map((item, index) => (
                <li key={item.path}>
                  {block.mosaic ? <MosaicPicture path={item.path} index={index} /> : !block.plain && <CardPicture path={item.path} />}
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
                  {isPreview && isDraftPath(item.path) && <span className="draft">{ui.draft}</span>}
                </li>
              ))}
            </ul>
          </div>
        </Section>
      );

    case "cards":
      return (
        <Section className="cards-block" id={block.id} heading={block.heading}>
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
        </Section>
      );

    case "table":
      return (
        <Section className="table-block" heading={block.heading}>
          <div className="body">
            {block.intro && <p>{block.intro}</p>}
            <Table head={block.head} rows={block.rows} />
            {block.after}
          </div>
        </Section>
      );

    case "scope":
      return (
        <Section className="scope-block" heading={block.heading}>
          <div className="body scope">
            <div>
              <h3>{ui.included}</h3>
              <GatedList className="yes" items={block.included} />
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
        </Section>
      );

    case "steps":
      return (
        <Section className={block.picture ? "steps-block with-picture" : "steps-block"} heading={block.heading}>
          {block.picture && <PagePicture path={block.picture} place="side" early={false} />}
          <div className="body">
            {block.intro && <p>{block.intro}</p>}
            <ol className="steps">
              {block.steps
                .map((step) => ({ ...step, ...resolve(step.text) }))
                .filter(canShow)
                .map((step) => (
                  <li key={step.title}>
                    {step.when && <span className="when">{step.when}</span>}
                    <h3>{step.title}</h3>
                    {step.text && <p>{step.text}</p>}
                    {step.pending && <Pending what={step.pending} />}
                  </li>
                ))}
            </ol>
          </div>
        </Section>
      );

    case "jobs":
      return (
        <Section className="jobs-block" heading={block.heading}>
          <div className="body">
            <p>{block.intro}</p>
            <ul className="jobs">
              {block.items.map((item) => (
                <li key={item.path}>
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
            {block.also && (
              <>
                <h3>{block.also.label}</h3>
                <ul className="tags also">
                  {block.also.items.filter((item) => isVisiblePath(item.path)).map((item) => (
                    <li key={item.path}>
                      <a href={item.path}>{item.title}</a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </Section>
      );

    case "services": {
      const ids = shownServices(block.ids);
      return ids.length > 0 ? (
        <Section className="cards-block" heading={block.heading}>
          <div className="body">
            {block.intro && <p>{block.intro}</p>}
            <ul className="cards">
              {ids.map((id) => {
                const price = confirmedPrice(id);
                return (
                  <li key={id}>
                    <CardPicture path={catalog[id].path} />
                    <Icon name={catalog[id].icon} />
                    <h3>
                      <a href={catalog[id].path}>{catalog[id].name}</a>
                    </h3>
                    <p>{catalog[id].line}</p>
                    {price && <p className="small price">{price}</p>}
                    {isDraft(id) && <span className="draft">{ui.draft}</span>}
                  </li>
                );
              })}
            </ul>
          </div>
        </Section>
      ) : null;
    }

    case "extras": {
      const ids = block.ids.filter(canShowExtra);
      return ids.length > 0 ? (
        <Section className="cards-block" heading={block.heading}>
          <div className="body">
            {block.intro && <p>{block.intro}</p>}
            <ul className="cards">
              {ids.map((id) => (
                <li key={id}>
                  <Extra id={id} icon />
                </li>
              ))}
            </ul>
          </div>
        </Section>
      ) : null;
    }

    case "problems":
      return (
        <Section className="problems-block" heading={block.heading}>
          <div className="body">
            {block.intro && <p>{block.intro}</p>}
            <ul className="problems">
              {shownProblems().map(({ text, to }) => (
                <li key={text}>
                  <a href={catalog[to].path}>
                    <strong>{text}</strong>
                    <span>{catalog[to].name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      );

    case "quote":
      return (
        <Section className="prices-block quote-block" id="prices" heading={block.heading}>
          <div className="body">
            <p className="quote-price">{confirmedPrice(block.id) ?? ui.getQuote}</p>
            <p>{block.dependsOn}</p>
            {block.context && (
              <p className="context">
                {block.context.text} <a href={block.context.source.url}>{block.context.source.label}</a>
              </p>
            )}
            {block.read && (
              <p className="context">
                {ui.readFirst}{" "}
                {block.read.filter((item) => isVisiblePath(item.path)).map((item, index) => (
                  <Fragment key={item.path}>
                    {index > 0 && ", "}
                    <a href={item.path}>{item.label}</a>
                  </Fragment>
                ))}
              </p>
            )}
            <a className="button" href="#form">
              {ui.getQuote}
            </a>
          </div>
        </Section>
      );

    case "directory":
      return (
        <Section className="directory-block" heading={block.heading}>
          <div className="body">
            {block.intro && <p>{block.intro}</p>}
            <Directory groups={block.groups} filter={block.filter} cards={block.cards} text={ui.directory} />
          </div>
        </Section>
      );

    case "tool":
      return (
        <Section className="calculator-block" id="tool" heading={block.heading}>
          <div className="body">
            <p>{block.intro}</p>
            <ToolForm id={block.id} text={ui.toolForm} />
          </div>
        </Section>
      );

    case "speed-checker":
      return (
        <Section className="checker-block" id="checker" heading={block.heading}>
          <div className="body">
            <p>{block.intro}</p>
            <SpeedChecker text={ui.speed} label={ui.checker.label} placeholder={ui.checker.placeholder} />
          </div>
        </Section>
      );

    case "downloads":
      return (
        <Section className="jobs-block" heading={block.heading}>
          <ul className="body jobs downloads">
            {block.items.map((item) => (
              <li key={item.file}>
                <h3>{item.title}</h3>
                <p>
                  {item.text}
                  {isVisiblePath(item.use.path) && (
                    <>
                      {" "}
                      <a href={item.use.path}>{item.use.label}</a>
                    </>
                  )}
                </p>
                <a className="button quiet" href={item.file} download>
                  {ui.download}
                </a>
              </li>
            ))}
          </ul>
        </Section>
      );

    case "related": {
      const items = block.paths.filter((item) => isVisiblePath(item.path));
      return items.length > 0 ? (
        <Section className="related-block" heading={block.heading}>
          <ul className="body tags also">
            {items.map((item) => (
              <li key={item.path}>
                <a href={item.path}>{item.label}</a>
              </li>
            ))}
          </ul>
        </Section>
      ) : null;
    }

    case "calculator":
      return (
        <Section className="calculator-block" id="calculator" heading={block.heading}>
          <div className="body">
            <p>{block.intro}</p>
            <LeadCalculator text={ui.calculator} />
          </div>
        </Section>
      );

    case "seo-checker":
      return (
        <Section className="checker-block" id="checker" heading={block.heading}>
          <div className="body">
            <p>{block.intro}</p>
            <SeoChecker text={ui.checker} />
          </div>
        </Section>
      );

    case "self-check":
      return (
        <Section className="checker-block" id="checker" heading={block.heading}>
          <div className="body">
            <p>{block.intro}</p>
            <SelfCheck items={block.items} text={ui.selfCheck} />
          </div>
        </Section>
      );

    case "prices": {
      const visible = block.ids.filter(priceIsVisible);
      const both = block.currency === "both";
      const currency = block.currency === "gbp" ? "gbp" : "usd";
      return (
        <Section className="prices-block" id="prices" heading={block.heading}>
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
        </Section>
      );
    }

    case "proof":
      // There is no verified proof yet, so the live site has no proof section.
      return isPreview ? (
        <Section className="proof-block" heading={block.heading}>
          <div className="body samples">
            {block.samples.map((id) => (
              <SampleBlock key={id} id={id} />
            ))}
          </div>
        </Section>
      ) : null;

    case "result":
      if (!block.result && !isPreview) return null;
      return (
        <Section className="result-block" heading={block.heading}>
          <div className="body">
            <ResultCard result={block.result} />
          </div>
        </Section>
      );

    case "faq": {
      const items = block.items
        .map((item) => ({ q: item.q, ...resolveAnswer(item) }))
        .filter(canShow);
      return items.length > 0 ? (
        <Section className="faq-block" heading={block.heading}>
          <div className="body faq">
            {items.map((item, index) => (
              <details key={item.q} open={index === 0}>
                <summary>
                  <h3>{item.q}</h3>
                </summary>
                {item.text && <p>{item.text}</p>}
                {item.pending && <Pending what={item.pending} />}
              </details>
            ))}
          </div>
        </Section>
      ) : null;
    }
  }
}
