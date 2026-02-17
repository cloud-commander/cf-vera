import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { AboutHero } from "./about/components/AboutHero";
import { Narrative } from "./about/components/Narrative";
import { StrategicPillars } from "./about/components/StrategicPillars";
import { LeadershipQuote } from "./about/components/LeadershipQuote";
import { getAppUrl } from "@/constants/domains";

import { useExperience } from "@/context/ExperienceContext";
import { useEffect } from "react";
import { SEO } from "@/components/common/SEO";

export function About() {
  const { triggerMoment } = useExperience();

  useEffect(() => {
    // No specific moment for about yet, but let's add one if needed or just leave as placeholder
    // Actually, let's keep it as is unless we want to trigger something
  }, [triggerMoment]);

  return (
    <PageContainer>
      <SEO
        title="Our Evolution"
        description="Learn about Vera Financial Group's journey and strategic acquisition of Aura Pay."
      />
      <AboutHero />
      <Narrative />
      <StrategicPillars />
      <LeadershipQuote />

      {/* Final CTA */}
      <section className="py-24 bg-white text-center">
        <div className="container">
          <h2 className="text-3xl font-serif font-bold text-brand-dark mb-8">
            Access the Evolution
          </h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-brand-gold text-brand-dark hover:bg-brand-gold/90 font-bold px-8 h-12 rounded-full"
            >
              <a href={getAppUrl()} className="flex items-center">
                Access Intranet <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-brand-dark/20 text-brand-dark hover:bg-slate-50 px-8 h-12 rounded-full"
            >
              <Link to="/">Back to Home</Link>
            </Button>
          </div>
        </div>
      </section>
    </PageContainer>
  );
}
