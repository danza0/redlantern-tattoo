export interface Artist {
  slug: string;
  name: string;
  specialty: string;
  specialtyShort: string;
  instagram?: string;
  instagramHandle?: string;
  bio: string;
  portraitSrc: string;
  portraitAlt: string;
  gallerySrcs: string[];
}

export const ARTISTS: Artist[] = [
  {
    slug: "rebecca",
    name: "Rebecca Lofsnes",
    specialty:
      "Hand-poked finger tattoos, freckles, machine fine line. Minimalism and lettering.",
    specialtyShort: "Fine line · Hand-poke · Minimalism",
    instagram: "https://www.instagram.com/glossrocks/",
    instagramHandle: "@glossrocks",
    bio: `Rebecca is the owner and operator of Red Lantern Tattoo. With a passion for clean, intentional design, she specializes in hand-poked finger tattoos, delicate freckle placements, and machine fine-line work. Her style celebrates minimalism and lettering — pieces that are quiet, elegant, and deeply personal.

Rebecca founded Red Lantern to create a studio that feels as welcoming as it looks: a space where every client, regardless of background or experience level, can feel seen and cared for. She brings that same thoughtfulness to every tattoo she creates.

Whether you're getting your very first tattoo or adding to an existing collection, Rebecca will take the time to understand your vision and bring it to life with precision and care.`,
    portraitSrc: "/artists/rebecca/portrait.jpg",
    portraitAlt: "Rebecca Lofsnes – tattoo artist and owner",
    gallerySrcs: [],
  },
  {
    slug: "sasha",
    name: "Sasha",
    specialty: "Piercings — all styles and placements.",
    specialtyShort: "Piercings",
    instagram: undefined,
    instagramHandle: undefined,
    bio: "Sasha is our dedicated piercing specialist. Bio coming soon — follow Red Lantern on Instagram for her latest work.",
    portraitSrc: "/artists/sasha/portrait.jpg",
    portraitAlt: "Sasha – piercing specialist",
    gallerySrcs: [],
  },
  {
    slug: "nina",
    name: "Nina",
    specialty:
      "Fine line, black and grey, realism, florals, and custom tattoos.",
    specialtyShort: "Fine line · Realism · Florals",
    instagram: undefined,
    instagramHandle: undefined,
    bio: "Nina brings a delicate eye to fine-line and realistic work, with a particular love for botanicals and custom designs. Bio coming soon — follow Red Lantern on Instagram for her latest work.",
    portraitSrc: "/artists/nina/portrait.jpg",
    portraitAlt: "Nina – fine line and realism tattoo artist",
    gallerySrcs: [],
  },
  {
    slug: "kyle",
    name: "Kyle",
    specialty: "American Traditional.",
    specialtyShort: "American Traditional",
    instagram: undefined,
    instagramHandle: undefined,
    bio: "Kyle works in the bold lines and vivid palette of American Traditional tattooing. Bio coming soon — follow Red Lantern on Instagram for his latest work.",
    portraitSrc: "/artists/kyle/portrait.jpg",
    portraitAlt: "Kyle – American Traditional tattoo artist",
    gallerySrcs: [],
  },
  {
    slug: "max",
    name: "Max",
    specialty:
      "Bold lines, black and grey, colour, large-scale pieces, bodysuits, and full sleeves.",
    specialtyShort: "Large-scale · Colour · Bodysuits",
    instagram: undefined,
    instagramHandle: undefined,
    bio: "Max excels in ambitious, large-scale work — bodysuits, full sleeves, and statement pieces that command attention. Bio coming soon — follow Red Lantern on Instagram for his latest work.",
    portraitSrc: "/artists/max/portrait.jpg",
    portraitAlt: "Max – large-scale tattoo artist",
    gallerySrcs: [],
  },
];

export function getArtistBySlug(slug: string): Artist | undefined {
  return ARTISTS.find((a) => a.slug === slug);
}
