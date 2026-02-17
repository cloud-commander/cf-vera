import { motion } from "framer-motion";
import {
  ArrowLeft,
  Shield,
  Server,
  Globe,
  Lock,
  Unlock,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/button";

import { useExperience } from "@/context/ExperienceContext";
import { useEffect } from "react";
import { SEO } from "@/components/common/SEO";

export function Compare() {
  const { triggerMoment } = useExperience();

  useEffect(() => {
    // Reiterate Edge benefits and WARP specifically
    triggerMoment("edge-caching");
    triggerMoment("warp-latency");
  }, [triggerMoment]);

  return (
    <PageContainer>
      <SEO
        title="Architecture Comparison"
        description="Visual comparison of Legacy VPN vs Cloudflare Zero Trust architecture."
        noindex={true}
      />
      <div className="min-h-screen bg-slate-950 pt-24 pb-12 text-white">
        <div className="container max-w-6xl">
          <div className="flex items-center space-x-4 mb-8">
            <Button
              asChild
              variant="ghost"
              className="text-slate-400 hover:text-white"
            >
              <Link to="/internal/workspace">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Workspace
              </Link>
            </Button>
            <h1 className="text-3xl font-serif font-bold">
              Network Architecture Comparison
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Legacy VPN Model */}
            <div className="space-y-6">
              <div className="bg-white/5 border border-white/10 p-6 rounded-3xl h-[500px] relative overflow-hidden group">
                <div className="absolute inset-0 bg-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-xl font-bold text-red-400 flex items-center">
                    <Lock className="mr-2 h-5 w-5" /> Legacy VPN (Castle & Moat)
                  </h3>
                  <span className="text-xs font-mono text-slate-500 border border-slate-700 px-2 py-1 rounded">
                    Backhaul Pattern
                  </span>
                </div>

                <div className="relative h-[350px] flex flex-col justify-between items-center py-4">
                  {/* User */}
                  <div className="flex flex-col items-center z-10">
                    <div className="h-12 w-12 bg-slate-800 rounded-full flex items-center justify-center border border-slate-600">
                      <Globe className="h-6 w-6 text-slate-400" />
                    </div>
                    <span className="text-xs mt-2 text-slate-400">
                      Remote User
                    </span>
                  </div>

                  {/* Flow Animation - Slower, congested */}
                  <div className="absolute top-16 bottom-16 w-1 bg-slate-800/50">
                    <motion.div
                      animate={{ y: [0, 250] }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="w-3 h-3 bg-red-500 rounded-full absolute -left-1"
                    />
                  </div>

                  {/* VPN Gateway (Chokepoint) */}
                  <div className="flex flex-col items-center z-10 bg-slate-900 p-4 rounded-xl border border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.2)]">
                    <Server className="h-8 w-8 text-red-400" />
                    <span className="text-xs mt-2 text-red-400 font-bold">
                      VPN Concentrator
                    </span>
                    <span className="text-[10px] text-slate-500">
                      London HW Appliance
                    </span>
                  </div>

                  {/* App */}
                  <div className="flex flex-col items-center z-10">
                    <div className="h-12 w-12 bg-slate-800 rounded-xl flex items-center justify-center border border-slate-600">
                      <Server className="h-6 w-6 text-slate-300" />
                    </div>
                    <span className="text-xs mt-2 text-slate-400">
                      Internal Apps
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 p-6 rounded-2xl border border-white/5">
                <h4 className="font-bold text-red-400 mb-2">Pain Points</h4>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li className="flex items-start">
                    <span className="mr-2 text-red-500">×</span>
                    Traffic backhauled through central concentrator
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 text-red-500">×</span>
                    Implicit trust once inside the network
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 text-red-500">×</span>
                    Poor performance for global users
                  </li>
                </ul>
              </div>
            </div>

            {/* Cloudflare Zero Trust */}
            <div className="space-y-6">
              <div className="bg-white/5 border border-brand-gold/30 p-6 rounded-3xl h-[500px] relative overflow-hidden group">
                <div className="absolute inset-0 bg-brand-gold/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-xl font-bold text-brand-gold flex items-center">
                    <Shield className="mr-2 h-5 w-5" /> Cloudflare Zero Trust
                  </h3>
                  <span className="text-xs font-mono text-brand-gold/70 border border-brand-gold/20 px-2 py-1 rounded bg-brand-gold/10">
                    Edge Architecture
                  </span>
                </div>

                <div className="relative h-[350px] flex flex-col justify-between items-center py-4">
                  {/* User */}
                  <div className="flex flex-col items-center z-10">
                    <div className="h-12 w-12 bg-white/10 rounded-full flex items-center justify-center border border-brand-gold/50">
                      <Globe className="h-6 w-6 text-brand-gold" />
                    </div>
                    <span className="text-xs mt-2 text-slate-300">
                      Remote User
                    </span>
                  </div>

                  {/* Flow Animation - Fast, direct */}
                  <div className="absolute top-16 bottom-16 w-1 bg-brand-gold/20">
                    <motion.div
                      animate={{ y: [0, 250] }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="w-3 h-3 bg-brand-gold rounded-full absolute -left-1 shadow-[0_0_10px_#f59e0b]"
                    />
                  </div>

                  {/* Checkpoint (Edge) */}
                  <div className="z-10 bg-black/50 backdrop-blur-md p-4 rounded-full border border-brand-gold/50 mx-auto">
                    <div className="flex items-center space-x-4">
                      <div className="text-center">
                        <Shield className="h-5 w-5 text-brand-gold mx-auto mb-1" />
                        <span className="text-[10px] text-brand-gold">
                          Identity
                        </span>
                      </div>
                      <div className="w-px h-8 bg-white/10"></div>
                      <div className="text-center">
                        <Zap className="h-5 w-5 text-brand-gold mx-auto mb-1" />
                        <span className="text-[10px] text-brand-gold">
                          Optimisation
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* App */}
                  <div className="flex flex-col items-center z-10">
                    <div className="h-12 w-12 bg-white/10 rounded-xl flex items-center justify-center border border-brand-gold/30">
                      <Unlock className="h-6 w-6 text-brand-gold" />
                    </div>
                    <span className="text-xs mt-2 text-slate-300">
                      Secure Access
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 p-6 rounded-2xl border border-brand-gold/20">
                <h4 className="font-bold text-brand-gold mb-2">
                  Edge Benefits
                </h4>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li className="flex items-start">
                    <span className="mr-2 text-brand-gold">✓</span>
                    Authentication at the Edge (closest PoP)
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 text-brand-gold">✓</span>
                    Per-request verification (Never Trust, Always Verify)
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 text-brand-gold">✓</span>
                    Direct-to-app routing (No backhaul)
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
