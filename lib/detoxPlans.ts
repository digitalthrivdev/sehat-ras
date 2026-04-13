import type { SiteLocale } from "./locale";
import { siteCopy } from "./siteCopy";

export type DetoxPlanDef = {
  id: string;
  price: number;
  currency?: string;
};

/** Shown in banner + popup only; not listed in the main plan grid. */
export const TRIAL_PLAN: DetoxPlanDef = { id: "trial", price: 1, currency: "INR" };

export const DETOX_PLANS: DetoxPlanDef[] = [
  { id: "weekly", price: 199 },
  { id: "half-month", price: 399 },
  { id: "monthly", price: 799 },
];

export function getPlanByQueryParam(param: string | null): DetoxPlanDef | undefined {
  if (!param) return undefined;
  if (param === TRIAL_PLAN.id) return TRIAL_PLAN;
  return DETOX_PLANS.find((p) => p.id === param);
}

export function getPlanLabelForForm(param: string | null, locale: SiteLocale): string {
  const plan = getPlanByQueryParam(param);
  if (!plan) return "";
  const labels =
    siteCopy[locale].detoxPlanLabels[plan.id as keyof (typeof siteCopy)["en"]["detoxPlanLabels"]];
  if (!labels) return "";
  const cur = plan.currency ?? "INR";
  return `${labels.offer} | ${labels.duration} | ₹${plan.price} ${cur}`;
}

/** Structured plan data for lead API / spreadsheets (built from canonical plan id). */
export type DetoxPlanApiDetails = {
  id: string;
  price: number;
  currency: string;
  labelEn: string;
  labelHi: string;
  en: { offer: string; duration: string; description: string };
  hi: { offer: string; duration: string; description: string };
};

export function buildPlanDetailsForApi(planQueryParam: string | null | undefined): DetoxPlanApiDetails | null {
  const raw = typeof planQueryParam === "string" ? planQueryParam.trim() : "";
  const plan = getPlanByQueryParam(raw || null);
  if (!plan) return null;

  const key = plan.id as keyof (typeof siteCopy)["en"]["detoxPlanLabels"];
  const en = siteCopy.en.detoxPlanLabels[key];
  const hi = siteCopy.hi.detoxPlanLabels[key];
  if (!en || !hi) return null;

  const currency = plan.currency ?? "INR";
  return {
    id: plan.id,
    price: plan.price,
    currency,
    labelEn: getPlanLabelForForm(raw || null, "en"),
    labelHi: getPlanLabelForForm(raw || null, "hi"),
    en: { offer: en.offer, duration: en.duration, description: en.description },
    hi: { offer: hi.offer, duration: hi.duration, description: hi.description },
  };
}
