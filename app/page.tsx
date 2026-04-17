import { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { ArtistsStrip } from "@/components/home/artists-strip";
import { Reviews } from "@/components/home/reviews";
import { MapSection } from "@/components/home/map";
import { FaqSection } from "@/components/home/faq";
import { CtaBand } from "@/components/home/cta-band";
import { AboutIntro } from "@/components/home/about-intro";
import { StudioGallery } from "@/components/home/studio-gallery";

export const metadata: Metadata = {
  title: "Red Lantern Tattoo & Piercing | Victoria BC",
  description:
    "Walk-in tattoo and piercing studio in Victoria's Chinatown. Electric & hand-poked tattoos, fine line, piercings. Open 7 days, 11 AM–6 PM. LGBTQ+ friendly · Women-owned.",
};

export default function HomePage() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:px-4 focus:py-2 focus:bg-[#B91C1C] focus:text-white focus:rounded-br-lg"
      >
        Skip to main content
      </a>

      <Hero />
      <AboutIntro />
      <StudioGallery />
      <ArtistsStrip />
      <Reviews />
      <MapSection />
      <FaqSection />
      <CtaBand />
    </>
  );
}
