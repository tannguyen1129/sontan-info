import { siteConfig } from "../src/lib/site";
import SonTanPortfolio from "../src/App";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: siteConfig.name,
      jobTitle: "Software Engineer",
      url: siteConfig.url,
      email: siteConfig.email,
      telephone: siteConfig.phone,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Ho Chi Minh City",
        addressCountry: "VN",
      },
      sameAs: [siteConfig.linkedin, siteConfig.github],
      knowsAbout: [...siteConfig.keywords],
    },
    {
      "@type": "WebSite",
      name: siteConfig.shortName,
      url: siteConfig.url,
      description: siteConfig.description,
      inLanguage: "en",
    },
    {
      "@type": "CollectionPage",
      name: siteConfig.title,
      url: siteConfig.url,
      description: siteConfig.description,
      isPartOf: {
        "@type": "WebSite",
        name: siteConfig.shortName,
        url: siteConfig.url,
      },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SonTanPortfolio />
    </>
  );
}
