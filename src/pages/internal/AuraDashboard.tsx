import { motion } from "framer-motion";
import {
  Activity,
  Globe,
  Database,
  ArrowLeft,
  Shield,
  Zap,
  LogOut,
} from "lucide-react";
import { Link } from "react-router-dom";
import { API_METRICS, MIGRATION_STATUS } from "@/constants/mockInternalData";
import { PageContainer } from "@/components/layout/PageContainer";
import { useSession } from "@/context/SessionContext";
import { Button } from "@/components/ui/button";
import { useExperience } from "@/context/ExperienceContext";
import { useEffect } from "react";
import { SEO } from "@/components/common/SEO";

export function AuraDashboard() {
  const { logout, user } = useSession();
  const isManaged = user?.device_posture === "managed";
  const { triggerMoment } = useExperience();

  useEffect(() => {
    if (isManaged) {
      triggerMoment("integration-onboarding");
    }
  }, [isManaged, triggerMoment]);

  if (!isManaged) {
    return (
      <PageContainer>
        <SEO
          title="Access Denied - Aura Dashboard"
          description="Access to this resource requires a managed device posture."
          noindex={true}
        />
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md w-full bg-white/[0.02] border border-white/10 rounded-3xl p-10 text-center backdrop-blur-3xl shadow-2xl"
          >
            <div className="h-20 w-20 bg-amber-500/10 rounded-2xl flex items-center justify-center border border-amber-500/20 mx-auto mb-8 animate-pulse">
              <Shield className="h-10 w-10 text-amber-500" />
            </div>
            <h2 className="text-2xl font-serif font-bold text-white mb-4">
              Secure Access Required
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              Aura Pay Engine Control contains sensitive infrastructure APIs and
              requires a{" "}
              <span className="text-white font-bold">
                Managed Device Posture
              </span>
              . HTML5 Clientless access is restricted for this application.
            </p>
            <div className="bg-slate-900/50 rounded-2xl p-6 border border-white/5 text-left mb-8">
              <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">
                Remediation Steps
              </h4>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3 text-xs text-slate-300">
                  <div className="h-1.5 w-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                  <Link
                    to="/enroll"
                    className="hover:text-amber-400 underline underline-offset-2 decoration-amber-500/30"
                  >
                    Install Cloudflare WARP client
                  </Link>
                </li>
                <li className="flex items-start space-x-3 text-xs text-slate-300">
                  <div className="h-1.5 w-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                  <span>Enroll device into Vera corporate MDM</span>
                </li>
              </ul>
            </div>
            <div className="flex flex-col space-y-3">
              <Button
                asChild
                className="w-full bg-white text-brand-dark hover:bg-white/90 font-bold rounded-xl h-12"
              >
                <Link to="/internal">Return to Portal</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <SEO
        title="Aura Pay Dashboard"
        description="Real-time payment infrastructure monitoring and migration status."
        noindex={true}
      />
      <div className="min-h-screen bg-slate-950 text-white pt-24 pb-12">
        <div className="container">
          <div className="flex items-center justify-between mb-12">
            <div className="flex items-center space-x-4">
              <Link
                to="/internal"
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <ArrowLeft className="h-6 w-6 text-slate-400" />
              </Link>
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <Zap className="h-4 w-4 text-brand-gold" />
                  <span className="text-xs font-bold text-brand-gold uppercase tracking-[0.2em]">
                    Live Integration
                  </span>
                </div>
                <h1 className="text-3xl font-serif font-bold">
                  Aura Pay | Engine Control
                </h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right hidden sm:block">
                <div className="text-[10px] text-slate-500 uppercase font-bold">
                  Global Status
                </div>
                <div className="text-sm text-green-400 font-mono">
                  ALL SYSTEMS OPERATIONAL
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="h-12 w-12 rounded-xl bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center">
                  <Shield className="h-6 w-6 text-brand-gold" />
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={logout}
                  className="rounded-xl border border-white/10 bg-white/5 hover:bg-red-500/20 hover:text-red-400 transition-colors"
                >
                  <LogOut className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              {
                label: "API Health",
                value: API_METRICS.health,
                icon: Activity,
                color: "text-green-400",
              },
              {
                label: "Avg Latency",
                value: API_METRICS.latency,
                icon: Zap,
                color: "text-brand-gold",
              },
              {
                label: "Throughput",
                value: API_METRICS.requests,
                icon: Globe,
                color: "text-blue-400",
              },
              {
                label: "Error Rate",
                value: API_METRICS.errors,
                icon: Database,
                color: "text-slate-400",
              },
            ].map((metric) => (
              <div
                key={metric.label}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm"
              >
                <metric.icon className={`h-5 w-5 mb-4 ${metric.color}`} />
                <div className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">
                  {metric.label}
                </div>
                <div className="text-2xl font-mono font-bold">
                  {metric.value}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
              <div className="p-6 border-b border-white/10 flex items-center justify-between">
                <h3 className="font-bold flex items-center text-brand-gold">
                  <Database className="h-5 w-5 mr-2" />
                  Migration Progress: Aura -&gt; Vera Cloud
                </h3>
                <div className="text-2xl font-mono font-bold">
                  {MIGRATION_STATUS.overall}%
                </div>
              </div>
              <div className="p-8">
                <div className="relative h-4 w-full bg-white/5 rounded-full mb-12 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${MIGRATION_STATUS.overall}%` }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="absolute inset-0 bg-gradient-to-r from-brand-gold to-white rounded-full"
                  />
                </div>

                <div className="space-y-8">
                  {MIGRATION_STATUS.phases.map((phase) => (
                    <div
                      key={phase.name}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center space-x-4">
                        <div
                          className={`h-2 w-2 rounded-full ${phase.status === "Completed" ? "bg-green-400" : "bg-brand-gold animate-pulse"}`}
                        ></div>
                        <div>
                          <div className="font-bold text-sm">{phase.name}</div>
                          <div className="text-xs text-slate-500">
                            Scheduled: {phase.date}
                          </div>
                        </div>
                      </div>
                      <div
                        className={`text-[10px] font-bold px-2 py-1 rounded border ${
                          phase.status === "Completed"
                            ? "border-green-400/30 text-green-400 bg-green-400/5"
                            : "border-brand-gold/30 text-brand-gold bg-brand-gold/5"
                        }`}
                      >
                        {phase.status.toUpperCase()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-brand-gold/5 border border-brand-gold/20 rounded-2xl p-8">
              <h3 className="text-xl font-serif font-bold text-brand-gold mb-6">
                Technical Note (RAG-02)
              </h3>
              <div className="space-y-6 text-sm text-slate-300 leading-relaxed">
                <p>
                  The{" "}
                  <span className="text-white font-bold">Bridge Protocol</span>{" "}
                  handles high-volume settlement between Aura's real-time engine
                  and the Vera legacy COBOL ledger.
                </p>
                <p>
                  Edinburgh PoP is currently handling 40% of the traffic while
                  London undergoing security hardening for PCI-DSS 4.0
                  compliance.
                </p>
                <div className="p-4 bg-black/40 rounded-lg border border-white/5 font-mono text-xs text-brand-gold">
                  $ bridge-cli status --all
                  <br />
                  &gt; Node 1 (Edin): ACTIVE
                  <br />
                  &gt; Node 2 (Lon): HARDENING
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
