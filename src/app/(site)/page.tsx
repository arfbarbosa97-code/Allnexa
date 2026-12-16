import { BusinessCta } from "@/components/home/business-cta";
import { CategoriesSection } from "@/components/home/categories-section";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { OpportunitiesSection } from "@/components/home/opportunities-section";
import { ProvidersSection } from "@/components/home/providers-section";
import { QuoteCta } from "@/components/home/quote-cta";
import {
  getCategories,
  getFeaturedProviders,
  getLocations,
  getOpportunities,
} from "@/lib/data";

export default async function HomePage() {
  const [categories, locations, opportunities, providers] = await Promise.all([
    getCategories(),
    getLocations(),
    getOpportunities(),
    getFeaturedProviders(),
  ]);

  return (
    <>
      <Hero locations={locations} />
      <CategoriesSection categories={categories} />
      <OpportunitiesSection opportunities={opportunities} />
      <ProvidersSection providers={providers} />
      <HowItWorks />
      <QuoteCta />
      <BusinessCta />
    </>
  );
}
