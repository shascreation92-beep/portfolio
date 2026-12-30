import type { ReactNode } from "react";
import { isPreview } from "@/config/site";
import { answerLabels, answers, claimLabels, claims, services, type AnswerId, type ClaimId, type Currency, type ServiceId } from "@/config/facts";
import { ui } from "@/content/en/ui";
import { priceIsVisible, priceLabel } from "@/lib/prices";

/** Preview-only note. Production renders nothing. */
export function Pending({ what }: { what: string }) {
  return isPreview ? (
    <mark className="pending">
      {ui.toConfirm}: {what}
    </mark>
  ) : null;
}

/** Text that makes a promise. It stays off the live site until the promise is confirmed. */
export function Claim({ id, children }: { id: ClaimId; children: ReactNode }) {
  if (claims[id]) return children;
  if (!isPreview) return null;
  return (
    <>
      {children} <Pending what={claimLabels[id]} />{" "}
    </>
  );
}

/** Text built around a fact. It stays off the live site until the fact is supplied. */
export function Answer({ id, children }: { id: AnswerId; children: (value: string) => ReactNode }) {
  const value = answers[id];
  return value ? children(value) : <Pending what={answerLabels[id]} />;
}

export function Price({ id, currency }: { id: ServiceId; currency: Currency }) {
  if (!priceIsVisible(id)) return null;
  return (
    <>
      <strong className="price">{priceLabel(id, currency)}</strong>
      {!services[id].priceConfirmed && <mark className="pending">{ui.proposedPrice}</mark>}
    </>
  );
}

/** "Prices start at $900 a month." Left out of the live site until the price is confirmed. */
export function PriceSentence({ id, currency, children }: { id: ServiceId; currency: Currency; children: (price: string) => string }) {
  if (!priceIsVisible(id)) return null;
  const label = priceLabel(id, currency);
  return <> {children(label.charAt(0).toLowerCase() + label.slice(1))}</>;
}
