import { memo } from "react";
import { motion } from "framer-motion";
import { TrendingUp, Shield, Globe } from "lucide-react";
import type { Feature } from "@/types";

const FEATURES: Feature[] = [
  {
    icon: <TrendingUp className="h-6 w-6 text-brand-gold" />,
    title: "Wealth Management",
    description:
      "Tailored investment strategies designed to preserve and grow your capital in a complex global market.",
    delay: 0.2,
  },
  {
    icon: <Shield className="h-6 w-6 text-brand-gold" />,
    title: "Corporate Advisory",
    description:
      "Strategic guidance for mergers, acquisitions, and capital raising to drive your business forward.",
    delay: 0.4,
  },
  {
    icon: <Globe className="h-6 w-6 text-brand-gold" />,
    title: "Fintech Integration",
    description:
      "Leveraging Aura Pay technology to provide instant, secure cross-border transactions.",
    delay: 0.6,
  },
];

export function FeatureGrid() {
  return (
    <section className="py-32 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px] opacity-30"></div>

      <div className="container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl font-serif font-bold text-brand-dark mb-4 drop-shadow-sm">
            Pioneering a New Standard
          </h2>
          <p className="text-slate-600 text-lg">
            Integrated solutions for personal wealth and corporate growth.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {FEATURES.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              delay={feature.delay || 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

const FeatureCard = memo(({ icon, title, description, delay }: Feature) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -10 }}
      className="group p-8 bg-white/80 backdrop-blur-sm rounded-2xl shadow-[0_4px_20px_-12px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_40_px_-12px_rgba(0,0,0,0.15)] transition-all duration-300 border border-white/50 hover:border-brand-gold/30 hover:bg-white"
    >
      <div className="mb-6 p-4 bg-brand-dark/5 rounded-xl w-fit group-hover:bg-brand-gold/10 transition-colors">
        {icon}
      </div>
      <h3 className="text-2xl font-serif font-bold text-brand-dark mb-3 group-hover:text-brand-gold transition-colors">
        {title}
      </h3>
      <p className="text-slate-600 leading-relaxed">{description}</p>
    </motion.div>
  );
});

FeatureCard.displayName = "FeatureCard";
