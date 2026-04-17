import { SITE } from "@/content/site";

export function LocalBusinessJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "TattooParlor"],
    name: SITE.name,
    url: "https://www.redlanterntattoo.com",
    telephone: SITE.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.addressLine1,
      addressLocality: "Victoria",
      addressRegion: "BC",
      postalCode: "V8W 3G9",
      addressCountry: "CA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 48.4284,
      longitude: -123.3693,
    },
    openingHours: "Mo-Su 11:00-18:00",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: SITE.rating,
      reviewCount: SITE.reviewCount,
    },
    image: "https://www.redlanterntattoo.com/og/og-default.png",
    sameAs: [
      SITE.social.facebook,
      SITE.social.instagram,
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
