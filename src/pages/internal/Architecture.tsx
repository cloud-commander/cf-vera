import { Shield, Network, Zap, Lock, Database, Server } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { MermaidDiagram } from "@/components/education/MermaidDiagram";
import { ARCHITECTURE_DIAGRAM } from "@/components/diagrams/ArchitectureDiagram";
import { useEffect } from "react";
import { useExperience } from "@/context/ExperienceContext";
import { SEO } from "@/components/common/SEO";

export function Architecture() {
  const { triggerMoment } = useExperience();

  useEffect(() => {
    triggerMoment("architecture-simplicity");
  }, [triggerMoment]);

  return (
    <PageContainer>
      <SEO
        title="Reference Architecture"
        description="Technical reference architecture for the Vera Zero Trust platform."
        noindex={true}
      />
      <div className="min-h-screen bg-slate-50 pt-24 pb-12">
        <div className="container max-w-6xl">
          <div className="mb-12">
            <div className="flex items-center space-x-2 mb-2">
              <Network className="h-5 w-5 text-brand-gold" />
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                Target Design
              </span>
            </div>
            <h1 className="text-4xl font-serif font-bold text-brand-dark mb-4">
              Reference Architecture
            </h1>
            <p className="text-slate-500 max-w-2xl text-lg leading-relaxed">
              Explore the target state for the Vera platform. This diagram
              visualises how requests are identity-gated and inspected at the
              Cloudflare Edge.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Mermaid Diagram Container */}
            <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-xl p-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-brand-gold/10 transition-all duration-700"></div>

              <div className="bg-slate-50/50 rounded-2xl border border-dashed border-slate-200 p-6 min-h-[400px] flex items-center justify-center">
                <MermaidDiagram chart={ARCHITECTURE_DIAGRAM} />
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start space-x-4">
                  <div className="h-10 w-10 bg-brand-dark rounded-xl flex items-center justify-center shrink-0">
                    <Shield className="h-5 w-5 text-brand-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-dark text-sm">
                      Identity-First Gating
                    </h4>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Access policies live at the Edge. No traffic reaches the
                      origin without valid JWT claims.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="h-10 w-10 bg-brand-dark rounded-xl flex items-center justify-center shrink-0">
                    <Zap className="h-5 w-5 text-brand-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-dark text-sm">
                      Edge Optimization
                    </h4>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Smart routing and caching ensure sub-100ms response times
                      globally.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Side Panel: Component Specs */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <h3 className="font-bold text-brand-dark mb-4 flex items-center">
                  <Lock className="h-4 w-4 mr-2 text-brand-gold" />
                  Security Specs
                </h3>
                <div className="space-y-4">
                  <div className="p-3 bg-slate-50 rounded-xl">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                      Identity
                    </div>
                    <div className="text-sm font-bold text-slate-700">
                      Cloudflare Access (JWT)
                    </div>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                      Device Posture
                    </div>
                    <div className="text-sm font-bold text-slate-700">
                      WARP Client
                    </div>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                      DLP Engine
                    </div>
                    <div className="text-sm font-bold text-slate-700">
                      Regex + AI Gateway
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl">
                <h3 className="font-bold mb-4 text-brand-gold flex items-center">
                  <Database className="h-4 w-4 mr-2" />
                  Data Layer
                </h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center text-slate-400 hover:text-white transition-colors cursor-default">
                    <span className="h-1.5 w-1.5 bg-brand-gold rounded-full mr-3 animate-pulse"></span>
                    Managed AI Search: RAG
                  </li>
                  <li className="flex items-center text-slate-400 hover:text-white transition-colors cursor-default">
                    <span className="h-1.5 w-1.5 bg-brand-gold rounded-full mr-3 animate-pulse"></span>
                    R2: Document Store
                  </li>
                  <li className="flex items-center text-slate-400 hover:text-white transition-colors cursor-default">
                    <span className="h-1.5 w-1.5 bg-brand-gold rounded-full mr-3 animate-pulse"></span>
                    D1: User Feedback & Logs
                  </li>
                  <li className="flex items-center text-slate-400 hover:text-white transition-colors cursor-default">
                    <span className="h-1.5 w-1.5 bg-brand-gold rounded-full mr-3 animate-pulse"></span>
                    KV: Session State
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <h3 className="font-bold text-brand-dark mb-4 flex items-center">
                  <Server className="h-4 w-4 mr-2 text-brand-gold" />
                  Compute
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-500">Global PoPs</span>
                    <span className="font-bold text-brand-dark">330+</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-500">Latency Target</span>
                    <span className="font-bold text-brand-dark">&lt; 50ms</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
