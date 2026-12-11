import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { SITE_URL, faqs, services } from "./src/data/site.js";

// Adds FAQ and service structured data (JSON-LD) to index.html at build time,
// using the same text the Services and FAQ sections show on the page.
const structuredData = () => ({
  name: "structured-data",
  transformIndexHtml() {
    const graph = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "FAQPage",
          "@id": `${SITE_URL}#faq`,
          mainEntity: faqs.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        },
        {
          "@type": "ProfessionalService",
          "@id": `${SITE_URL}#services`,
          name: "Khalid Hussain, AI Engineering & Automation Services",
          url: `${SITE_URL}#services`,
          image: `${SITE_URL}og-image.jpg`,
          founder: { "@id": `${SITE_URL}#person` },
          areaServed: "Worldwide",
          address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "AI engineering, automation and full stack development services",
            itemListElement: services.map(({ title, summary }) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: title, description: summary },
            })),
          },
        },
      ],
    };
    return [
      {
        tag: "script",
        attrs: { type: "application/ld+json" },
        children: JSON.stringify(graph),
        injectTo: "head",
      },
    ];
  },
});

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), structuredData()],
  base: "./",
});
