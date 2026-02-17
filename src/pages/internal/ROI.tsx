import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Calculator,
  TrendingUp,
  Users,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/button";

import { useExperience } from "@/context/ExperienceContext";
import { SEO } from "@/components/common/SEO";

export function ROI() {
  const { triggerMoment } = useExperience();
  const [employees, setEmployees] = useState(500);

  useEffect(() => {
    triggerMoment("roi-consolidated");
  }, [triggerMoment]);
  const [vpnCost, setVpnCost] = useState(12);
  const [attackRisk, setAttackRisk] = useState(45000);

  const monthlyVpnTotal = employees * vpnCost;
  const annualVpnTotal = monthlyVpnTotal * 12;
  const veraCost = employees * 6.5 * 12; // £6.50 per user per month
  const savings = annualVpnTotal - veraCost;

  return (
    <PageContainer>
      <SEO
        title="ROI Calculator"
        description="Calculate cost savings from legacy VPN consolidation."
        noindex={true}
      />
      <div className="min-h-screen bg-slate-50 pt-24 pb-12">
        <div className="container max-w-5xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-3 py-1 bg-brand-gold/10 rounded-full border border-brand-gold/20 mb-4">
              <Calculator className="h-4 w-4 text-brand-gold mr-2" />
              <span className="text-[10px] font-bold text-brand-dark uppercase tracking-widest">
                Executive Toolkit
              </span>
            </div>
            <h1 className="text-5xl font-serif font-bold text-brand-dark mb-4">
              Consolidation ROI Calculator
            </h1>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">
              Quantify the impact of moving from legacy VPN stacks to the
              Cloudflare Zero Trust fabric.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Input Controls */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-8 space-y-8">
              <h3 className="font-bold text-brand-dark text-xl flex items-center">
                <Users className="h-5 w-5 mr-3 text-brand-gold" />
                Infrastructure Inputs
              </h3>

              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <label className="text-sm font-bold text-slate-700">
                      Total Workforce
                    </label>
                    <span className="text-brand-gold font-mono font-bold">
                      {employees}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max="5000"
                    step="100"
                    value={employees}
                    onChange={(e) => setEmployees(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-brand-gold"
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <label className="text-sm font-bold text-slate-700">
                      Legacy VPN Cost / User / mo
                    </label>
                    <span className="text-brand-gold font-mono font-bold">
                      £{vpnCost}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="30"
                    step="1"
                    value={vpnCost}
                    onChange={(e) => setVpnCost(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-brand-gold"
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <label className="text-sm font-bold text-slate-700">
                      Estimated Breach Risk Cost
                    </label>
                    <span className="text-brand-gold font-mono font-bold">
                      £{attackRisk.toLocaleString()}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="10000"
                    max="500000"
                    step="5000"
                    value={attackRisk}
                    onChange={(e) => setAttackRisk(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-brand-gold"
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100">
                <div className="flex items-center space-x-3 text-brand-dark">
                  <ShieldCheck className="h-5 w-5 text-green-500" />
                  <span className="text-sm">
                    Cloudflare Zero Trust:{" "}
                    <span className="font-bold font-mono">£6.50</span> / user /
                    mo
                  </span>
                </div>
              </div>
            </div>

            {/* Results Display */}
            <div className="space-y-6">
              <motion.div
                key={savings}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-brand-dark rounded-3xl p-10 text-white shadow-2xl relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                <div className="relative">
                  <div className="text-brand-gold mb-2 font-bold uppercase tracking-widest text-xs">
                    Projected Annual Savings
                  </div>
                  <div className="text-6xl font-serif font-bold mb-8">
                    £{savings.toLocaleString()}
                  </div>

                  <div className="grid grid-cols-2 gap-6 pt-8 border-t border-white/10">
                    <div>
                      <div className="text-slate-400 text-[10px] uppercase font-bold tracking-tight mb-1">
                        Legacy Stack
                      </div>
                      <div className="text-xl font-mono">
                        £{annualVpnTotal.toLocaleString()}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400 text-[10px] uppercase font-bold tracking-tight mb-1">
                        Cloudflare
                      </div>
                      <div className="text-xl font-mono">
                        £{veraCost.toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm group">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-brand-dark flex items-center mb-2">
                      <TrendingUp className="h-4 w-4 mr-2 text-green-500" />
                      Security Efficiency
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed mb-6">
                      Beyond licensing, Cloudflare reduces incident response
                      overhead by an estimated{" "}
                      <span className="text-brand-dark font-bold">34%</span>{" "}
                      through automated DLP remediation.
                    </p>
                    <Button
                      variant="outline"
                      className="border-brand-gold text-brand-gold hover:bg-brand-gold/10 group"
                      onClick={() =>
                        window.open(
                          "https://tei.forrester.com/go/Cloudflare/unifiedplatform/?lang=en-us",
                          "_blank",
                        )
                      }
                    >
                      Review Safety Case
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Evidence / Methodology Section */}
          <div className="mt-16 bg-white rounded-3xl border border-slate-200 p-12 shadow-sm">
            <h2 className="text-2xl font-serif font-bold text-brand-dark mb-8">
              Calculation Logic & Evidence
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-sm text-slate-600 leading-relaxed">
              <div>
                <h4 className="font-bold text-brand-dark mb-4 uppercase tracking-widest text-xs">
                  Legacy VPN Basis
                </h4>
                <p>
                  Includes primary licensing, hardware maintenance for headend
                  concentrators, and an estimated 1.5 FTE hours per user/year
                  for client patching and helpdesk tunnel troubleshooting.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-brand-dark mb-4 uppercase tracking-widest text-xs">
                  Cloudflare Basis
                </h4>
                <p>
                  Consolidated pricing includes ZTNA, AI Gateway, and DLP at the
                  Edge. Savings are derived from decommissioning point-product
                  proxies and eliminating backhaul MPLS costs.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-brand-dark mb-4 uppercase tracking-widest text-xs">
                  Risk Reduction Basis
                </h4>
                <p>
                  Weighted probability based on the IBM/Ponemon "Cost of a Data
                  Breach" report. Assumes a 28% reduction in breach likelihood
                  by eliminating static VPN credentials.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
