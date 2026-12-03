import mixpanel from "mixpanel-browser";

const TOKEN = "e17e1efcd41481c832fd76b2568f6548";

mixpanel.init(TOKEN, {
  track_pageview: false, // we fire manually so we can add properties
  persistence: "localStorage",
  ignore_dnt: false, // respect the browser's Do Not Track setting
  // Off until the visitor accepts analytics (see src/lib/consent.ts).
  opt_out_tracking_by_default: (() => {
    try { return localStorage.getItem("wayzyy_consent") !== "granted"; } catch { return true; }
  })(),
});

export const setMixpanelConsent = (granted: boolean) =>
  granted ? mixpanel.opt_in_tracking() : mixpanel.opt_out_tracking();

export const mp = {
  /** Track each SPA route without sending contact details. */
  pageView() {
    mixpanel.track("Page Viewed", {
      url: window.location.href,
      referrer: document.referrer || "direct",
    });
  },

  listingViewed(listing: { id: string; city?: string; category?: string }) {
    mixpanel.track("Listing Viewed", {
      listing_id: listing.id,
      city: listing.city ?? "",
      category: listing.category ?? "",
    });
  },

  bookingStarted(listing: { id: string; city?: string; category?: string }) {
    mixpanel.track("Booking Started", {
      listing_id: listing.id,
      city: listing.city ?? "",
      category: listing.category ?? "",
    });
  },

  enquiryStarted(listing: { id: string; city?: string; category?: string }) {
    mixpanel.track("Enquiry Started", {
      listing_id: listing.id,
      city: listing.city ?? "",
      category: listing.category ?? "",
    });
  },

  enquirySubmitted(listing: { id: string; city?: string; category?: string }) {
    mixpanel.track("Enquiry Submitted", {
      listing_id: listing.id,
      city: listing.city ?? "",
      category: listing.category ?? "",
    });
  },

  /** Waitlist form submitted */
  waitlistSignup(audience: "host" | "traveler", email: string) {
    mixpanel.track("Waitlist Signup", {
      audience,
      email_domain: email.split("@")[1] ?? "",
    });
    // Do not identify by email or store it as a profile property: the address
    // stays out of analytics (only the email domain above is sent).
    mixpanel.people.set({
      audience,
      signup_date: new Date().toISOString(),
    });
  },

  /** Host ↔ Traveler toggle in Two Sides section */
  sideToggled(side: "host" | "traveler") {
    mixpanel.track("Side Toggled", { side });
  },

  /** A section scrolled into view */
  sectionViewed(section: string) {
    mixpanel.track("Section Viewed", { section });
  },

  /** Dark / light theme toggled */
  themeChanged(theme: string) {
    mixpanel.track("Theme Changed", { theme });
  },
};
