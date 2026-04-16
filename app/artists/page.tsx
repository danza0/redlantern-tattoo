import { Metadata } from "next";
import { ArtistsIndexPage } from "@/components/pages/artists-index-page";

export const metadata: Metadata = {
  title: "Artists",
  description:
    "Meet the talented artists at Red Lantern Tattoo & Piercing. Fine line, hand-poke, American Traditional, realism, and piercings.",
};

export default function ArtistsPage() {
  return <ArtistsIndexPage />;
}
