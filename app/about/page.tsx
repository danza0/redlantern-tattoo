import { Metadata } from "next";
import { AboutPage } from "@/components/pages/about-page";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Red Lantern Tattoo & Piercing — Victoria's friendliest walk-in studio in Chinatown, led by owner Rebecca Lofsnes and co-owner Cam Davis.",
};

export default function About() {
  return <AboutPage />;
}
