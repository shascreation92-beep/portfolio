import { isPreview } from "@/config/site";
import { services, type Currency, type ServiceId } from "@/config/facts";

const symbols: Record<Currency, string> = { usd: "$", gbp: "£" };

export const priceIsVisible = (id: ServiceId) => isPreview || services[id].priceConfirmed;

export function amount(id: ServiceId, currency: Currency) {
  return `${symbols[currency]}${services[id][currency].toLocaleString("en-US")}`;
}

export function priceLabel(id: ServiceId, currency: Currency) {
  const service = services[id];
  return `${service.from ? "From " : ""}${amount(id, currency)} ${service.unit}`;
}
