"use server";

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
    const res = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone, city }),
    });

    if (!res.ok) {
      return { success: false, error: "Something went wrong. Please try again." };
    }

    return { success: true };
  } catch {
    return { success: false, error: "Network error. Please try again." };
  }
}
