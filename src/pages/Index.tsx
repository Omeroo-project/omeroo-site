import React from "react";
import { useLocation } from "react-router-dom";
import { useScroll, useSpring, motion } from "framer-motion";
import { HeroTriptych } from "@/components/HeroTriptych";
import { Marquee } from "@/components/Marquee";
import { WhySection } from "@/components/WhySection";
import { TwoSides } from "@/components/TwoSides";
import { EconomicsSection } from "@/components/EconomicsSection";
import { Principles } from "@/components/Principles";
import { BlogSection } from "@/components/BlogSection";
import { HousePartiesSection } from "@/components/HousePartiesSection";
import { HostBannerSection } from "@/components/HostBannerSection";
import { HomeCalculatorSection } from "@/components/HomeCalculatorSection";
import { OnboardingDocSection } from "@/components/OnboardingDocSection";
import { WaitlistSection } from "@/components/WaitlistSection";
import { SiteFooter } from "@/components/SiteFooter";
import { useTrackSection } from "@/hooks/use-track-section";
import { SEO } from "@/components/SEO";

const Index = () => {
  // /about renders this page too; its title must match the prerendered /about metadata.
  const isAbout = useLocation().pathname === "/about";
  // top page-progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    mass: 0.4,
  });

  // section tracking refs
  const whyRef = useTrackSection("Why Section");
  const twoSidesRef = useTrackSection("Two Sides");
  const housePartiesRef = useTrackSection("House Parties");
  const waitlistRef = useTrackSection("Waitlist");

  // JSON-LD schemas
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Wayzyy",
      "url": "https://wayzyy.com",
      "logo": "https://wayzyy.com/favicon.png",
      "email": "hello@wayzyy.com",
      "description": "Homestays with a flat-fee subscription rate and honest pricing."
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "Wayzyy",
      "url": "https://wayzyy.com"
    }
  ];

  return (
    <SEO
      title={isAbout ? "About Wayzyy: short-term rentals built around hosts and guests" : "Wayzyy - cozy stays, crazy nights and fair hosting . That's wayzyy"}
      description={isAbout ? "Why Wayzyy exists: 0% booking commission for hosts, the full price up front for guests, and verified stays across Goa." : "Honest pricing for travelers. Fair, evidence-respecting policies for hosts. Homestays with a flat fee subscription rate. Wayzyy is open in Goa. Hosts can list. Guests can book."}
      jsonLd={schemas}
    >
      <div className="relative bg-background text-foreground">
        <motion.div
          style={{ scaleX, transformOrigin: "0% 50%" }}
          className="fixed inset-x-0 top-0 z-[60] h-[2px] bg-ember"
        />

        <main>
          <HeroTriptych />

          <Marquee
            items={[
              "No hidden fees",
              "Honest reviews",
              "Real listings",
              "Hosts heard",
              "Receipts respected",
              "Walk in, breathe out",
            ]}
          />

          <div ref={whyRef as React.RefObject<HTMLDivElement>}><WhySection /></div>
          <div ref={twoSidesRef as React.RefObject<HTMLDivElement>}><TwoSides /></div>
          <EconomicsSection />
          <Principles />
          <div ref={housePartiesRef as React.RefObject<HTMLDivElement>}><HousePartiesSection /></div>
          <BlogSection />
          <HostBannerSection />
          <HomeCalculatorSection />
          <OnboardingDocSection />
          <div ref={waitlistRef as React.RefObject<HTMLDivElement>}><WaitlistSection /></div>
        </main>

        <SiteFooter />
      </div>
    </SEO>
  );
};

export default Index;
