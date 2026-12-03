import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { getConsent, setConsent } from "@/lib/consent";

// Shown until the visitor picks; the choice can be changed later on /cookies.
export function ConsentBanner() {
  const [choice, setChoice] = useState(getConsent());
  useEffect(() => {
    const sync = () => setChoice(getConsent());
    window.addEventListener("wayzyy-consent", sync);
    return () => window.removeEventListener("wayzyy-consent", sync);
  }, []);
  if (choice) return null;
  return (
    <div
      role="dialog"
      aria-label="Analytics and advertising cookies"
      className="fixed inset-x-3 bottom-20 z-[60] mx-auto max-w-xl rounded-2xl border bg-background p-4 shadow-lg sm:bottom-4"
    >
      <p className="text-sm text-muted-foreground">
        We use analytics and advertising cookies to see which pages help guests and hosts and to measure our ads.
        They stay off unless you accept. See our <Link to="/cookies" className="underline">cookie policy</Link>.
      </p>
      <div className="mt-3 flex gap-2">
        <Button size="sm" onClick={() => setConsent("granted")}>Accept</Button>
        <Button size="sm" variant="outline" onClick={() => setConsent("denied")}>Decline</Button>
      </div>
    </div>
  );
}
