"use server";

import { buildPlanDetailsForApi } from "../../lib/detoxPlans";

export type LeadFormState = {
  success: boolean;
  error?: string;
};

export async function saveLeadAction(
  _prevState: LeadFormState,
  formData: FormData
): Promise<LeadFormState> {
  // Honeypot — bots fill this, humans don't
  const trap = (formData.get("website") as string) ?? "";
  if (trap.length > 0) {
    // Silently succeed so bots don't know they were caught
    return { success: true };
  }

  const name = (formData.get("name") as string)?.trim();
  const phone = (formData.get("phone") as string)?.trim();
  const city = (formData.get("city") as string)?.trim();
  const product = ((formData.get("product") as string) ?? "").trim();
  const plan = ((formData.get("plan") as string) ?? "").trim();
  const planIdRaw = ((formData.get("planId") as string) ?? "").trim();
  const planDetails = buildPlanDetailsForApi(planIdRaw || null);

  // Server-side validation
  if (!name || name.length < 2) {
    return { success: false, error: "Please enter a valid name." };
  }
  if (!phone || !/^[6-9]\d{9}$/.test(phone)) {
    return { success: false, error: "Please enter a valid 10-digit Indian mobile number." };
  }
  if (!city || city.length < 2) {
    return { success: false, error: "Please enter your city." };
  }

  const scriptUrl = process.env.SHEET_SCRIPT_URL;
  if (!scriptUrl) {
    return { success: false, error: "Configuration error. Please try again later." };
  }

  try {
    const payload: Record<string, unknown> = {
      name,
      phone,
      city,
      product: product.length > 0 ? product : "General inquiry",
      plan: plan.length > 0 ? plan : "Not specified",
      planId: planDetails?.id ?? "",
      planPrice: planDetails != null ? planDetails.price : "",
      planCurrency: planDetails?.currency ?? "",
      planLabelEn: planDetails?.labelEn ?? "",
      planLabelHi: planDetails?.labelHi ?? "",
      planOfferEn: planDetails?.en.offer ?? "",
      planDurationEn: planDetails?.en.duration ?? "",
      planDescriptionEn: planDetails?.en.description ?? "",
      planOfferHi: planDetails?.hi.offer ?? "",
      planDurationHi: planDetails?.hi.duration ?? "",
      planDescriptionHi: planDetails?.hi.description ?? "",
      planDetails: planDetails ?? null,
    };

    const res = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      return { success: false, error: "Something went wrong. Please try again." };
    }

    return { success: true };
  } catch {
    return { success: false, error: "Network error. Please try again." };
  }
}
