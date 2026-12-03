import { useEffect, useState } from "react";
import { PolicyLayout } from "@/components/PolicyLayout";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { getConsent, setConsent } from "@/lib/consent";

export default function CookiePolicy() {
  const [choice, setChoice] = useState(getConsent());
  useEffect(() => {
    const sync = () => setChoice(getConsent());
    window.addEventListener("wayzyy-consent", sync);
    return () => window.removeEventListener("wayzyy-consent", sync);
  }, []);
  return (
    <SEO
      title="Cookie Policy - Wayzyy"
      description="Which cookies and analytics tools Wayzyy uses, what they are for, and how to turn them on or off."
      path="/cookies"
    >
      <PolicyLayout title="Cookie Policy" subtitle="What runs on wayzyy.com and how to control it">
        <p>
          Some cookies keep the site working (login, search filters). Analytics and advertising tools stay <strong>off until you accept</strong>.
          You can change your choice at any time here, and your browser's Do Not Track setting is respected.
        </p>
        <p>
          Your current choice: <strong>{choice === "granted" ? "Analytics and advertising on" : choice === "denied" ? "Analytics and advertising off" : "Not chosen yet (off)"}</strong>
        </p>
        <div className="flex gap-2">
          <Button size="sm" onClick={() => setConsent("granted")}>Accept</Button>
          <Button size="sm" variant="outline" onClick={() => setConsent("denied")}>Decline</Button>
        </div>

        <h2>What we use, when you accept</h2>
        <ul>
          <li><strong>Google Analytics 4 and Google Tag Manager</strong>: which pages are visited and which steps of a booking are completed.</li>
          <li><strong>Google Ads</strong>: whether an ad led to a confirmed booking.</li>
          <li><strong>Meta Pixel</strong>: the same, for Meta ads.</li>
          <li><strong>Microsoft Clarity</strong>: anonymous session recordings to find confusing pages.</li>
          <li><strong>Mixpanel</strong>: product usage events such as listings viewed.</li>
        </ul>

        <h2>What we never send to these tools</h2>
        <p>
          Aadhaar or DigiLocker details, phone numbers, names, message text, exact private property addresses, or your email address.
          A waitlist sign-up shares only the domain of your email (for example gmail.com).
        </p>

        <h2>Questions</h2>
        <p>Write to hello@wayzyy.com. See also our Privacy Policy at wayzyy.com/privacy.</p>
      </PolicyLayout>
    </SEO>
  );
}
