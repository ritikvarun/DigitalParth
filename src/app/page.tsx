import PortfolioExperience from "@/components/PortfolioExperience";
import { FAQS, PORTFOLIO_PROFILE } from "@/data/agency";

export default function HomePage() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: PORTFOLIO_PROFILE.firstName,
        jobTitle: PORTFOLIO_PROFILE.headlineRole,
        url: "https://nexoradigital.io",
        email: PORTFOLIO_PROFILE.email,
        telephone: PORTFOLIO_PROFILE.phone,
        knowsAbout: [
          "Social Media Marketing",
          "Technical Website SEO",
          "Brand Strategy",
          "Performance Advertising",
          "Next.js Web Performance",
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <PortfolioExperience />
    </>
  );
}
