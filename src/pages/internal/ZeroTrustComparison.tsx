import {
  ShieldAlert,
  ShieldCheck,
  Globe,
  BarChart3,
  ArrowRight,
  Target,
  Users,
  AlertTriangle,
} from "lucide-react";
import { Link } from "react-router-dom";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/common/SEO";

const COMPARISON_PILLARS = [
  {
    title: "The Legacy VPN Model",
    subtitle: "Castle-and-Moat Architecture",
    type: "legacy",
    icon: <ShieldAlert className="h-6 w-6 text-red-500" />,
    points: [
      {
        label: "Trust model",
        value: "Binary (Inside vs. Outside)",
        description:
          "Once inside, the network is flat. Compromised credentials grant lateral movement across all systems.",
      },
      {
        label: "User Experience",
        value: "Friction-Heavy",
        description:
          "Manual connect/disconnect. High latency due to backhauling traffic to centralised data centres.",
      },
      {
        label: "Deployment",
        value: "Hardware-Dependent",
        description:
          "Requires expensive appliances and complex MPLS/VPN concentrator maintenance.",
      },
    ],
  },
  {
    title: "Cloudflare Zero Trust",
    subtitle: "Identity-Aware Edge Security",
    type: "modern",
    icon: <ShieldCheck className="h-6 w-6 text-brand-gold" />,
    points: [
      {
        label: "Trust model",
        value: "Adaptive & Continuous",
        description:
          "Never trust, always verify. Access is granted per-application based on identity and device posture.",
      },
      {
        label: "User Experience",
        value: "Transparent & Global",
        description:
          "Connects automatically via 330+ globally distributed PoPs. Sub-50ms performance worldwide.",
      },
      {
        label: "Deployment",
        value: "Software-Defined",
        description:
          "Cloud-native. Deploys in minutes without network re-architecture or hardware shipping.",
      },
    ],
  },
];

const STAKEHOLDER_VALUE = [
  {
    role: "The CEO",
    vision: "Agility",
    description:
      "Onboard new acquisitions or contractors in hours, not months. Business velocity is no longer limited by IT.",
  },
  {
    role: "The CISO",
    vision: "Risk Mitigation",
    description:
      "Kill lateral movement. If a device is compromised, the blast radius is limited to a single application.",
  },
  {
    role: "The CFO",
    vision: "Cost Consolidation",
    description:
      "Eliminate VDI licenses and legacy MPLS costs. Shift from CapEx to a simplified OpEx model.",
  },
];

export function ZeroTrustComparison() {
  return (
    <PageContainer>
      <SEO
        title="Zero Trust Comparison"
        description="Comparison of Zero Trust Architecture vs Legacy VPN models."
        noindex={true}
      />
      <div className="min-h-screen bg-slate-50 pt-24 pb-20">
        <div className="container max-w-6xl">
          <div className="mb-12">
            <div className="flex items-center space-x-2 mb-2">
              <BarChart3 className="h-5 w-5 text-brand-gold" />
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                Strategic Comparison
              </span>
            </div>
            <h1 className="text-4xl font-serif font-bold text-brand-dark mb-4">
              Zero Trust vs. Legacy VPN
            </h1>
            <p className="text-slate-500 max-w-2xl text-lg leading-relaxed">
              Why leading organisations are moving away from traditional VPNs to
              an identity-first, edge-based security model.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {COMPARISON_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className={`bg-white rounded-3xl p-8 border ${pillar.type === "modern" ? "border-brand-gold/30 shadow-xl relative" : "border-slate-200"}`}
              >
                {pillar.type === "modern" && (
                  <div className="absolute -top-3 left-8 bg-brand-gold text-brand-dark text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter">
                    Recommended State
                  </div>
                )}
                <div className="flex items-center space-x-4 mb-8">
                  <div
                    className={`h-12 w-12 rounded-2xl flex items-center justify-center ${pillar.type === "modern" ? "bg-brand-dark" : "bg-slate-100"}`}
                  >
                    {pillar.icon}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-brand-dark">
                      {pillar.title}
                    </h2>
                    <p className="text-sm text-slate-400 font-mono">
                      {pillar.subtitle}
                    </p>
                  </div>
                </div>

                <div className="space-y-8">
                  {pillar.points.map((point) => (
                    <div key={point.label}>
                      <div className="flex items-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
                        <ArrowRight className="h-3 w-3 mr-2 text-brand-gold" />
                        {point.label}
                      </div>
                      <div
                        className={`text-lg font-serif font-bold mb-2 ${pillar.type === "modern" ? "text-brand-dark" : "text-slate-600"}`}
                      >
                        {point.value}
                      </div>
                      <p className="text-sm text-slate-500 leading-relaxed italic">
                        "{point.description}"
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-brand-dark rounded-3xl p-10 text-white overflow-hidden relative mb-16">
            <div className="absolute top-0 right-0 p-10 opacity-5">
              <Globe className="h-64 w-64" />
            </div>

            <div className="relative z-10 max-w-3xl">
              <h2 className="text-3xl font-serif font-bold text-brand-gold mb-6">
                Competitive Architecture
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <h3 className="font-bold text-lg mb-4 flex items-center">
                    <AlertTriangle className="h-5 w-5 mr-3 text-red-400" />
                    Competitive "Legacy ZTNA"
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Many ZTNA competitors rely on "virtual pops" in public
                    clouds, often introducing 100ms+ of latency. They frequently
                    require complex "connectors" per app and lack a unified
                    control plane for AI, WAN, and Zero Trust.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-4 flex items-center">
                    <Target className="h-5 w-5 mr-3 text-brand-gold" />
                    The Cloudflare Advantage
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Cloudflare runs its own global backbone. Traffic is never
                    "backhauled"—it's processed at the closest of 330+ PoPs to
                    the user. One platform handles everything from DNS filtering
                    to AI governance.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <section>
            <h2 className="text-2xl font-serif font-bold text-brand-dark mb-8 text-center">
              Value to Stakeholders
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {STAKEHOLDER_VALUE.map((item) => (
                <div
                  key={item.role}
                  className="bg-white border border-slate-200 rounded-3xl p-6 text-center hover:border-brand-gold/50 transition-colors"
                >
                  <div className="h-10 w-10 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-gold">
                    <Users className="h-5 w-5" />
                  </div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
                    {item.role}
                  </div>
                  <div className="text-xl font-bold text-brand-dark mb-4">
                    {item.vision}
                  </div>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-16 text-center">
            <Button
              asChild
              className="bg-brand-dark text-white hover:bg-black h-14 px-10 rounded-2xl text-lg font-bold"
            >
              <Link to="/internal/setup-guide">
                View Implementation Guide{" "}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
