import { business, claims, contact } from "@/config/facts";
import { isPreview, site } from "@/config/site";
import { pageAt } from "@/content/registry";
import type { Locale, Page } from "@/content/types";
import { forms, type FieldRule } from "@/lib/forms";
import { structuredData } from "@/lib/structured-data";
import { isAddedService, isOfferedPlan } from "@/lib/services";
import { isDraftPath } from "@/lib/visible";
import { BlockView, resolve } from "./Blocks";
import { Pending } from "./gates";
import { GradientText } from "./Heading";
import { LeadForm } from "./LeadForm";
import { PagePicture } from "./Picture";
import { Reveal } from "./Reveal";

function WhatsApp({ label }: { label: string }) {
  return contact.whatsapp ? (
    <a className="button quiet" href={`https://wa.me/${contact.whatsapp}`}>
      {label}
    </a>
  ) : (
    <Pending what="WhatsApp number, shown here as the second option" />
  );
}

export function crumbs(page: Page): Page[] {
  if (page.path === "/") return [];
  const home = pageAt("/")!;
  const parent = page.parent ? pageAt(page.parent) : undefined;
  return [home, ...(parent ? [parent] : []), page];
}

export function PageView({ page, locale }: { page: Page; locale: Locale }) {
  const { ui } = locale;
  const trail = crumbs(page);
  const formText = page.form && ui.forms[page.form];
  const bookingLink = page.form === "call" ? contact.bookingUrl : null;

  const service = page.service && isAddedService(page.service.id) ? page.service.id : undefined;
  const more = page.answerMore && resolve(page.answerMore);

  // Drafts must not reach the browser of a live visitor, not even as a form option.
  const rules = page.form && forms[page.form].map((rule: FieldRule) => (rule.options ? { ...rule, options: rule.options.filter(isOfferedPlan) } : rule));
  const formUi = { ...ui.form, plans: Object.fromEntries(Object.entries(ui.form.plans).filter(([plan]) => isOfferedPlan(plan))) };

  // The picture fills the free half of the first screen. Where a form or a fact box sits there, it follows below.
  const pictureBeside = !page.formFirst && !page.glance;
  const pictureInBlock = page.blocks.some((block) => block.kind === "steps" && block.picture === page.path);

  const leadForm = page.form && rules && formText && (
    <LeadForm
      form={page.form}
      page={page.path}
      rules={rules}
      service={service}
      button={formText.button}
      text={formUi}
      replyTime={claims.repliesInOneBusinessDay ? ui.form.replyTime : null}
      whatsapp={contact.whatsapp}
    />
  );

  return (
    <main id="content" className={page.article || page.legalDraft ? "reading" : undefined}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData(page, trail) }} />

      <div className="hero">
        <div className="wrap">
          <div className="hero-text">
            {trail.length > 0 && (
              <nav className="crumbs" aria-label={ui.breadcrumbs}>
                <ol>
                  {trail.map((item) => (
                    <li key={item.path}>{item === page ? <span aria-current="page">{item.crumb}</span> : <a href={item.path}>{item.crumb}</a>}</li>
                  ))}
                </ol>
              </nav>
            )}
            {page.tagline && <p className="tagline">{page.tagline}</p>}
            <h1>
              <GradientText text={page.h1} phrase={page.h1Phrase} />
            </h1>
            <div className="answer">
              {page.answer}
              {more && (isPreview || !more.pending) && (
                <p>
                  {more.text} {more.pending && <Pending what={more.pending} />}
                </p>
              )}
            </div>
            {isPreview && isDraftPath(page.path) && <Pending what={page.needs ?? (service ? ui.draftPage : ui.draftText)} />}
            {page.article && (
              <p className="byline">
                {ui.publishedBy} <a href="/about/">{site.name}</a>.{" "}
                {page.article.reviewed && business.publicName && (
                  <>
                    {ui.reviewedBy} <a href="/about/#founder">{business.publicName}</a>
                    {business.publicRole && `, ${business.publicRole}`}.{" "}
                  </>
                )}
                {ui.updated}{" "}
                <time dateTime={page.article.checked}>
                  {new Date(page.article.checked).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}
                </time>
                . {page.parent === "/guides/" && <a href="/guides/#how">{ui.howGuides}</a>}
                {page.parent === "/guides/" && !page.article.reviewed && (
                  <>
                    {" "}
                    <Pending what="read this guide again, then your name appears here as reviewer" />
                  </>
                )}
              </p>
            )}
            {formText && !page.article && (
              <div className="actions">
                <a className="button" href={bookingLink ?? "#form"}>
                  {page.button ?? formText.button}
                </a>
                {page.secondLink ? (
                  <a className="button quiet" href={page.secondLink.path}>
                    {page.secondLink.label}
                  </a>
                ) : (
                  <WhatsApp label={ui.whatsapp} />
                )}
              </div>
            )}
            {page.otherVersion && (
              <p className="other-version">
                {page.otherVersion.text} <a href={page.otherVersion.path}>{page.otherVersion.label}</a>
              </p>
            )}
          </div>
          {page.formFirst && leadForm && (
            <div className="hero-form" id="form">
              <h2>{formText?.title}</h2>
              <p>{formText?.text}</p>
              {leadForm}
            </div>
          )}
          {page.glance && (
            <div className="glance">
              <h2>{page.glance.title}</h2>
              <dl>
                {page.glance.rows.filter((row) => isPreview || row.ready !== false).map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
          {pictureBeside && <PagePicture path={page.path} place="side" early />}
        </div>
      </div>

      {page.strip && (
        <div className="strip">
          <div className="wrap">
            <p>{page.strip.label}</p>
            <ul>
              {page.strip.names.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <div className="wrap blocks">
        {!pictureBeside && !pictureInBlock && <PagePicture path={page.path} place="wide" early={page.blocks.length === 0} />}
        {page.legalDraft && !business.privacyAndTermsReviewed && isPreview && (
          <p>
            <Pending what="this is a draft for legal review" />
          </p>
        )}
        {page.blocks.map((block) => (
          <BlockView key={block.heading} block={block} />
        ))}
        {page.article && (
          <section className="block">
            <h2>{ui.sources}</h2>
            {page.article.sources.length > 0 ? (
              <ul className="body">
                {page.article.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url}>{source.label}</a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="body">{ui.ownAdvice}</p>
            )}
          </section>
        )}
      </div>

      {page.form && formText && (
        <section className={page.formFirst ? "form-band short" : "form-band"} id={page.formFirst ? undefined : "form"}>
          <div className="wrap">
            <div>
              <h2>{formText.title}</h2>
              <p>{formText.text}</p>
              <WhatsApp label={ui.whatsapp} />
            </div>
            {page.formFirst ? (
              <a className="button" href="#form">
                {formText.button}
              </a>
            ) : (
              leadForm
            )}
          </div>
        </section>
      )}
      <Reveal />
    </main>
  );
}
