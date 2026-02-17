import { ShieldCheck, Zap, Layers } from "lucide-react";
import type { Feature } from "@/types";

const PILLARS: Feature[] = [
  {
    icon: <Zap className="h-6 w-6" />,
    title: "Real-Time Treasury",
    description:
      "Aura Pay's ledger tech allows for sub-second settlement across 40+ markets, removing the friction of legacy T+2 systems.",
  },
  {
    icon: <ShieldCheck className="h-6 w-6" />,
    title: "Zero-Trust Custody",
    description:
      "Implementing Cloudflare Zero Trust architecture to protect every digital asset, from retail deposits to institutional reserves.",
  },
  {
    icon: <Layers className="h-6 w-6" />,
    title: "Hyper-Personalization",
    description:
      "Utilizing the Aura AI engine to provide predictive wealth management insights tailored to bespoke client needs.",
  },
];

export function StrategicPillars() {
  return (
    <section className="py-24 bg-slate-50 relative">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-serif font-bold text-brand-dark mb-4">
            Strategic Pillars
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto">
            The foundations of our newly integrated global ecosystem.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {PILLARS.map((pillar) => (
            <PillarCard
              key={pillar.title}
              icon={pillar.icon}
              title={pillar.title}
              description={pillar.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function PillarCard({ icon, title, description }: Feature) {
  return (
    <div className="p-8 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-xl transition-all group overflow-hidden relative">
      <div className="absolute top-0 right-0 w-24 h-24 bg-brand-gold/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-brand-gold/10 transition-colors" />
      <div className="mb-6 p-4 bg-brand-dark/5 text-brand-gold rounded-xl w-fit group-hover:bg-brand-dark group-hover:text-white transition-all duration-300">
        {icon}
      </div>
      <h3 className="text-2xl font-serif font-bold text-brand-dark mb-4 group-hover:text-brand-gold transition-colors">
        {title}
      </h3>
      <p className="text-slate-600 leading-relaxed">{description}</p>
    </div>
  );
}
