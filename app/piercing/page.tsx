import { Metadata } from "next";
import { PiercingPage } from "@/components/pages/piercing-page";

export const metadata: Metadata = {
  title: "Piercing",
  description:
    "Professional piercing services at Red Lantern Tattoo & Piercing in Victoria BC. Walk-ins welcome. Book online with Sasha, our piercing specialist.",
};

export default function Piercing() {
  return <PiercingPage />;
}
