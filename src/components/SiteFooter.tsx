import { Link } from "react-router-dom";
import { Instagram, Linkedin, Twitter } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="px-4 pt-6 pb-20 sm:px-10 sm:pt-14 sm:pb-10">
      <div className="liquid-glass container rounded-3xl border border-white/10 p-5 sm:p-12">
        {/* Top row */}
        <div className="flex flex-col gap-6 xl:flex-row xl:items-start xl:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <img src="/favicon.svg" alt="Wayzyy" className="h-8 w-8 sm:h-11 sm:w-11 rounded-full object-cover" />
              <span className="font-display font-bold text-sm tracking-wide text-foreground sm:hidden">
                WAYZYY
              </span>
            </div>
            <p className="max-w-xs text-xs sm:text-sm text-muted-foreground leading-relaxed">
              cozy stays, crazy nights and fair hosting . That's wayzyy
            </p>
            <a
              href="mailto:hello@wayzyy.com"
              className="inline-block text-xs text-muted-foreground hover:text-foreground transition-colors font-medium"
            >
              hello@wayzyy.com
            </a>
          </div>

          {/* Links - 2-column grid on phones, 4 on tablets, flex row from xl (six columns crush on tablets) */}
          <div className="grid grid-cols-2 gap-5 text-xs sm:grid-cols-4 sm:text-sm xl:flex xl:flex-row xl:gap-12 pt-2 xl:pt-0 border-t border-white/10 xl:border-0">
            {/* Nav */}
            <div className="flex flex-col gap-1.5">
              <p className="text-[10px] sm:text-xs uppercase tracking-widest text-muted-foreground/60 font-semibold mb-0.5">Navigate</p>
              <a className="text-muted-foreground hover:text-foreground transition-colors" href="/about#why">Why Wayzyy</a>
              <Link className="text-muted-foreground hover:text-foreground transition-colors" to="/about">About us</Link>
              <Link className="text-muted-foreground hover:text-foreground transition-colors" to="/about/team">Our team</Link>
              <Link className="text-muted-foreground hover:text-foreground transition-colors" to="/careers">Careers</Link>
              <Link className="text-muted-foreground hover:text-foreground transition-colors" to="/app">Get the app</Link>
              <Link className="text-muted-foreground hover:text-foreground transition-colors" to="/onboarding">Founding Hosts Deck</Link>
              <a className="text-muted-foreground hover:text-foreground transition-colors" href="/about#two-sides">For Hosts & Guests</a>
              <Link className="text-muted-foreground hover:text-foreground transition-colors" to="/waitlist">Join Waitlist</Link>
              <Link className="text-muted-foreground hover:text-foreground transition-colors" to="/host">List your property</Link>
            </div>

            {/* Stays: also gives the place pages links from every page of the site */}
            <div className="flex flex-col gap-1.5">
              <p className="text-[10px] sm:text-xs uppercase tracking-widest text-muted-foreground/60 font-semibold mb-0.5">Stays in Goa</p>
              <Link className="text-muted-foreground hover:text-foreground transition-colors" to="/goa/stays">All of Goa</Link>
              <Link className="text-muted-foreground hover:text-foreground transition-colors" to="/north-goa/stays">North Goa</Link>
              <Link className="text-muted-foreground hover:text-foreground transition-colors" to="/candolim/stays">Candolim</Link>
              <Link className="text-muted-foreground hover:text-foreground transition-colors" to="/siolim/stays">Siolim</Link>
              <Link className="text-muted-foreground hover:text-foreground transition-colors" to="/goa/stays/villas">Villas</Link>
              <Link className="text-muted-foreground hover:text-foreground transition-colors" to="/goa/stays/pools">With a pool</Link>
              <Link className="text-muted-foreground hover:text-foreground transition-colors" to="/goa/stays/workation">Workation stays</Link>
            </div>

            {/* Guides: links every page to the travel and host guides Google
                hadn't indexed yet (it treats pages linked from the whole site as important). */}
            <div className="flex flex-col gap-1.5">
              <p className="text-[10px] sm:text-xs uppercase tracking-widest text-muted-foreground/60 font-semibold mb-0.5">Goa guides</p>
              <Link className="text-muted-foreground hover:text-foreground transition-colors" to="/blog/vagator-goa-beach-guide">Vagator</Link>
              <Link className="text-muted-foreground hover:text-foreground transition-colors" to="/blog/palolem-beach-south-goa-guide">Palolem</Link>
              <Link className="text-muted-foreground hover:text-foreground transition-colors" to="/blog/agonda-beach-south-goa-guide">Agonda</Link>
              <Link className="text-muted-foreground hover:text-foreground transition-colors" to="/blog/cola-beach-goa-guide">Cola beach</Link>
              <Link className="text-muted-foreground hover:text-foreground transition-colors" to="/blog/galgibaga-beach-goa-guide">Galgibaga</Link>
              <Link className="text-muted-foreground hover:text-foreground transition-colors" to="/blog/goa-trip-budget-guide">Goa trip budget</Link>
              <Link className="text-muted-foreground hover:text-foreground transition-colors" to="/blog/how-to-start-airbnb-business-india">Start an Airbnb business</Link>
              <Link className="text-muted-foreground hover:text-foreground transition-colors" to="/blog/how-much-can-you-earn-vacation-rental-goa">What hosts earn in Goa</Link>
              <Link className="text-muted-foreground hover:text-foreground transition-colors" to="/blog">All guides</Link>
            </div>

            {/* Legal & Socials */}
            <div className="flex flex-col gap-4 xl:flex-row xl:gap-12">
              <div className="flex flex-col gap-1.5">
                <p className="text-[10px] sm:text-xs uppercase tracking-widest text-muted-foreground/60 font-semibold mb-0.5">Legal</p>
                <Link className="text-muted-foreground hover:text-foreground transition-colors" to="/policies">Policies</Link>
                <Link className="text-muted-foreground hover:text-foreground transition-colors" to="/privacy">Privacy Policy</Link>
                <Link className="text-muted-foreground hover:text-foreground transition-colors" to="/cookies">Cookie Policy</Link>
              </div>

              <div className="flex flex-col gap-1.5">
                <p className="text-[10px] sm:text-xs uppercase tracking-widest text-muted-foreground/60 font-semibold mb-0.5">Follow Us</p>
                <a
                  href="https://www.instagram.com/staywayzyy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Instagram className="h-3.5 w-3.5 text-ember shrink-0" /> Instagram
                </a>
                <a
                  href="https://www.linkedin.com/company/wayzyy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Linkedin className="h-3.5 w-3.5 text-ember shrink-0" /> LinkedIn
                </a>
                <a
                  href="https://x.com/wayzyycom"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Twitter className="h-3.5 w-3.5 text-ember shrink-0" /> X (Twitter)
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-6 border-t border-border pt-4 sm:mt-10 sm:pt-6 text-[11px] sm:text-xs text-muted-foreground text-center sm:text-left">
          <span>© {new Date().getFullYear()} Wayzyy Technologies Private Limited. GSTIN: 09AAECW5169M1ZL. Built honest.</span>
        </div>
      </div>
    </footer>
  );
}

