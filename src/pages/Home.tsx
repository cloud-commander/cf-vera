import { PageContainer } from "@/components/layout/PageContainer";
import { Hero } from "./home/components/Hero";
import { Stats } from "./home/components/Stats";
import { FeatureGrid } from "./home/components/FeatureGrid";
import { CTASection } from "./home/components/CTASection";
import { useExperience } from "@/context/ExperienceContext";
import { useEffect } from "react";
import { SEO } from "@/components/common/SEO";

export function Home() {
  const { triggerMoment } = useExperience();

  useEffect(() => {
    triggerMoment("edge-headers");
    triggerMoment("edge-caching");

    const timer = setTimeout(() => {
      triggerMoment("ma-context");
    }, 3000);

    return () => clearTimeout(timer);
  }, [triggerMoment]);

  return (
    <PageContainer>
      <SEO
        title="Welcome"
        description="Vera Financial Group - Secure, Modern, and Resilient Financial Services."
      />
      <Hero />
      <Stats />
      <FeatureGrid />
      <CTASection />
    </PageContainer>
  );
}
