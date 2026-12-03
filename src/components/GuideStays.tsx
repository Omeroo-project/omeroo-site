import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, MessageCircle, Users, BedDouble } from "lucide-react";
import { img } from "@/lib/img";
import { supabase } from "@/lib/supabase";
import { propertyPath } from "@/lib/propertySlug";
import { buildPlacePage, guestPrice, inr, isBrowsable, SEED_HOST_EMAILS, type PlaceListing } from "../../api/_lib/places";


const SUPPORT_PHONE_HREF = "918796895934";
const COLUMNS = "id, title, city, state, price_per_night, images, max_guests, bedrooms, amenities, space_type, pets_allowed, host_email, latitude, longitude";
const toArray = (raw: unknown): string[] => (Array.isArray(raw) ? raw.filter((x): x is string => typeof x === "string") : []);

/** Live Wayzyy stays near the place a guide is about, plus a group-quote link. Client-only; the guide's own text link stays crawlable. */
export function GuideStays({ place, area }: { place: string; area: string }) {
  const [page, setPage] = useState<ReturnType<typeof buildPlacePage> | undefined>();

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data } = await supabase.from("properties").select(COLUMNS).eq("status", "active");
      if (cancelled) return;
      const rows = (data ?? [])
        .filter((p: any) => !SEED_HOST_EMAILS.includes(String(p.host_email ?? "").toLowerCase()) && isBrowsable(p))
        .map((p: any) => ({ ...p, images: toArray(p.images), amenities: toArray(p.amenities) })) as PlaceListing[];
      const here = buildPlacePage(rows, place);
      // An area with no stays yet falls back to all of Goa rather than showing nothing.
      setPage(here && here.listings.length ? here : buildPlacePage(rows, "goa"));
    })();
    return () => { cancelled = true; };
  }, [place]);

  if (!page || page.listings.length === 0) return null;
  const nearby = page.kind === "goa" && place !== "goa";
  const shown = page.listings.slice(0, 3);
  const heading = nearby ? "Stays in Goa" : `Stays near ${area}`;
  const waText = `Hi Wayzyy, I read your ${area} guide and want a quote for a group stay. Dates: ___, guests: ___.`;

  return (
    <section className="not-prose mt-12 rounded-2xl border border-border bg-card/40 p-5 sm:p-6" aria-label={heading}>
      <h2 className="font-display text-xl font-bold text-foreground">{heading}</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        {page.listings.length} on Wayzyy. Prices include our 7% fee; GST is shown at checkout.
      </p>
      <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {shown.map((p) => (
          <li key={p.id}>
            <Link to={propertyPath(p)} className="group block">
              <div className="aspect-[4/3] overflow-hidden rounded-xl bg-muted">
                {p.images?.[0] && <img src={img(p.images[0], 480)} alt={p.title} width={480} height={360} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />}
              </div>
              <p className="mt-2 line-clamp-2 text-sm font-semibold leading-snug text-foreground">{p.title}</p>
              <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground"><MapPin className="h-3 w-3" />{[p.city, p.state].filter(Boolean).join(", ")}</p>
              <p className="mt-0.5 flex items-center gap-3 text-xs text-muted-foreground">
                {p.max_guests ? <span className="flex items-center gap-1"><Users className="h-3 w-3" />{p.max_guests} guests</span> : null}
                {p.bedrooms ? <span className="flex items-center gap-1"><BedDouble className="h-3 w-3" />{p.bedrooms} bedrooms</span> : null}
              </p>
              {Number(p.price_per_night) > 0 && <p className="mt-1 text-sm"><span className="font-bold">{inr(guestPrice(p.price_per_night))}</span><span className="text-muted-foreground"> / night</span></p>}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Link to={page.path} className="text-sm font-semibold text-ember underline underline-offset-4">See all {page.listings.length} stays{nearby ? "" : ` in ${page.placeName}`}</Link>
        <a
          href={`https://wa.me/${SUPPORT_PHONE_HREF}?text=${encodeURIComponent(waText)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium hover:border-ember"
        >
          <MessageCircle className="h-4 w-4" /> Get a group quote on WhatsApp
        </a>
      </div>
    </section>
  );
}
