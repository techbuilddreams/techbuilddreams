import type { Metadata } from 'next';
import { HeroSection } from '@/components/sections/HeroSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { ValuesSection } from '@/components/sections/ValuesSection';
import { PricingSection } from '@/components/sections/PricingSection';
import { AiRescueTeaser } from '@/components/sections/AiRescueTeaser';
import { CustomersSection } from '@/components/sections/CustomersSection';
import { ReviewsSection } from '@/components/sections/ReviewsSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { FAQSection } from '@/components/sections/FAQSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { faqs, homePortfolio } from '@/data/siteData';
import { faqPageSchema, breadcrumbSchema, portfolioItemListSchema } from '@/lib/schema';

export const metadata: Metadata = {
  alternates: { canonical: '/', languages: { en: '/', es: '/es', 'x-default': '/' } },
};

const homeFaqSchema = faqPageSchema(faqs);
const homeBreadcrumb = breadcrumbSchema([
  { name: 'Home', url: '/' },
]);
// Must list exactly what the home section shows (plan-confianza-home §agree).
const { clients: homeClients, own: homeOwn } = homePortfolio();
const homePortfolioList = portfolioItemListSchema(
  [...homeClients, ...homeOwn].map((c) => ({
    name: c.name,
    url: c.url,
    description: c.description,
    category: c.category,
    hasDetailPage: c.hasDetailPage,
    slug: c.slug,
  })),
);

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeBreadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homePortfolioList) }}
      />
      <HeroSection />
      <ServicesSection />
      <AiRescueTeaser />
      <ValuesSection />
      <PricingSection />
      <CustomersSection />
      <ReviewsSection />
      <ProcessSection />
      <AboutSection />
      <FAQSection />
      <ContactSection />
    </>
  );
}
