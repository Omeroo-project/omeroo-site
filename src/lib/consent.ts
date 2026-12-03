// Analytics/advertising consent. Everything is denied until the visitor accepts.
// index.html sets Google Consent Mode defaults to "denied" before GTM loads and
// re-applies a stored "granted" choice; this file handles later changes.
import { setMixpanelConsent } from "@/lib/mixpanel";

export const CONSENT_KEY = "wayzyy_consent";
export type ConsentChoice = "granted" | "denied";

export function getConsent(): ConsentChoice | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function setConsent(choice: ConsentChoice) {
  try {
    localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    // Storage blocked: the choice just won't persist.
  }
  const state = choice === "granted" ? "granted" : "denied";
  window.gtag?.("consent", "update", {
    ad_storage: state,
    ad_user_data: state,
    ad_personalization: state,
    analytics_storage: state,
  });
  setMixpanelConsent(choice === "granted");
  window.dispatchEvent(new Event("wayzyy-consent"));
}
