import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ARTISTS, getArtistBySlug } from "@/content/artists";
import { ArtistDetailPage } from "@/components/pages/artist-detail-page";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ARTISTS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const artist = getArtistBySlug(slug);
  if (!artist) return {};
  return {
    title: `${artist.name} — Artist`,
    description: `${artist.name} at Red Lantern Tattoo & Piercing. ${artist.specialty}`,
  };
}

export default async function ArtistPage({ params }: Props) {
  const { slug } = await params;
  const artist = getArtistBySlug(slug);
  if (!artist) notFound();

  return <ArtistDetailPage artist={artist} />;
}
