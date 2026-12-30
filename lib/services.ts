import { isPreview } from "@/config/site";
import { added, catalog, extras, problems, type AddedService, type CatalogId, type ExtraId } from "@/content/en/catalog";
import { addedServiceIds, type AddedServiceId } from "./forms";

/** Drafts exist in the preview only. */
export const isShown = (id: CatalogId) => isPreview || catalog[id].status === "live";

export const isExtraShown = (id: ExtraId) => isPreview || extras[id].status === "live";

export const isDraft = (id: CatalogId) => catalog[id].status === "draft";

export const shownServices = (ids: readonly CatalogId[]) => ids.filter(isShown);

export const shownProblems = () => problems.filter((problem) => isShown(problem.to));

export const isAddedService = (id: string): id is AddedServiceId => (addedServiceIds as readonly string[]).includes(id);

/** A form offers a new service only when its page is shown. */
export const isOfferedPlan = (plan: string) => !isAddedService(plan) || isShown(plan);

/** Undefined until the price is confirmed. */
export function confirmedPrice(id: CatalogId): string | undefined {
  if (!isAddedService(id)) return undefined;
  const service: AddedService = added[id];
  return service.priceConfirmed && service.price ? service.price : undefined;
}

const fallbacks: CatalogId[] = ["audit", "shopify-seo", "ai-search", "white-label"];

/** At least three services, even when some of the chosen ones are still drafts. */
export function relatedServices(self: AddedServiceId): CatalogId[] {
  const chosen = shownServices(added[self].related);
  const extra = fallbacks.filter((id) => !chosen.includes(id)).slice(0, Math.max(0, 3 - chosen.length));
  return [...chosen, ...extra];
}
