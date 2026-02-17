import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Terminal,
  Cpu,
  Globe,
  Lock,
  ShieldCheck,
  ChevronRight,
  Layout,
} from "lucide-react";
import { useSession } from "@/context/SessionContext";

export function DebugPanel() {
  const [isVisible, setIsVisible] = useState(false);
  const { user } = useSession();
  const [latency, setLatency] = useState(24);
  const pop = "LHR (London)";

  // Simulate jitter
  useEffect(() => {
    const interval = setInterval(() => {
      setLatency((prev) =>
        Math.max(18, Math.min(45, prev + (Math.random() * 10 - 5))),
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const mockJwt = useMemo(() => {
    if (!user) return null;
    const nowTs = Math.floor(new Date().getTime() / 1000);
    return {
      header: { alg: "RS256", typ: "JWT", kid: "v-key-001" },
      payload: {
        sub: user.sub,
        name: user.name,
        role: user.access_role,
        posture: user.device_posture || "unmanaged",
        iss: "auth.vera.local",
        iat: nowTs - 3600,
        exp: user.exp,
        entitlements: ["internal:hr", "internal:aura", "ai:chat"],
      },
    };
  }, [user]);

  if (!user || !mockJwt) return null;

  return (
    <div className="fixed bottom-6 left-6 z-[100]">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsVisible(!isVisible)}
        className="h-12 px-4 bg-slate-900 text-brand-gold rounded-xl shadow-2xl flex items-center space-x-3 border border-brand-gold/20 hover:border-brand-gold/50 transition-all group"
      >
        <div className="relative">
          <Terminal className="h-5 w-5" />
          <span className="absolute -top-1 -right-1 h-2 w-2 bg-green-500 rounded-full animate-pulse"></span>
        </div>
        <span className="font-mono text-xs font-bold uppercase tracking-widest hidden md:block">
          Technical X-Ray
        </span>
      </motion.button>

      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20, x: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20, x: -20 }}
            className="absolute bottom-16 left-0 w-[450px] bg-slate-950 rounded-2xl shadow-3xl border border-slate-800 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-slate-900 p-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="h-4 w-4 text-brand-gold" />
                <span className="text-white font-bold text-xs uppercase tracking-wider">
                  Edge Request Debugger
                </span>
              </div>
              <div className="flex space-x-1">
                <div className="h-2 w-2 rounded-full bg-red-500/20"></div>
                <div className="h-2 w-2 rounded-full bg-yellow-500/20"></div>
                <div className="h-2 w-2 rounded-full bg-green-500/20"></div>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Section: Edge Status */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-800">
                  <div className="flex items-center space-x-2 text-slate-500 mb-2">
                    <Globe className="h-3 w-3" />
                    <span className="text-[10px] uppercase font-bold tracking-tight">
                      Access Location
                    </span>
                  </div>
                  <div className="text-brand-gold font-mono text-xs">{pop}</div>
                </div>
                <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-800">
                  <div className="flex items-center space-x-2 text-slate-500 mb-2">
                    <Cpu className="h-3 w-3" />
                    <span className="text-[10px] uppercase font-bold tracking-tight">
                      Edge Latency
                    </span>
                  </div>
                  <div className="text-green-400 font-mono text-xs">
                    {latency.toFixed(1)}ms
                  </div>
                </div>
              </div>

              {/* Section: JWT Claims */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2 text-slate-400">
                    <Lock className="h-3 w-3" />
                    <span className="text-[10px] uppercase font-bold tracking-tight">
                      Identity Claims (JWT)
                    </span>
                  </div>
                  <span className="px-2 py-0.5 bg-green-500/10 text-green-500 rounded text-[9px] font-bold uppercase tracking-tighter border border-green-500/20">
                    Verified
                  </span>
                </div>
                <div className="bg-black/50 p-4 rounded-xl border border-slate-800 font-mono text-[10px] leading-relaxed text-slate-300 overflow-x-auto">
                  <div className="text-brand-gold mb-2">// Header</div>
                  <pre>{JSON.stringify(mockJwt.header, null, 2)}</pre>
                  <div className="text-brand-gold mt-4 mb-2">// Payload</div>
                  <pre>{JSON.stringify(mockJwt.payload, null, 2)}</pre>
                </div>
              </div>

              {/* Section: Active Policies */}
              <div>
                <div className="flex items-center space-x-2 text-slate-400 mb-3">
                  <Layout className="h-3 w-3" />
                  <span className="text-[10px] uppercase font-bold tracking-tight">
                    Active Security Rules
                  </span>
                </div>
                <div className="space-y-2">
                  {[
                    { label: "DLP Scanning", status: "Active" },
                    { label: "Context-Aware MFA", status: "Active" },
                    { label: "Device Posture Check", status: "Active" },
                  ].map((rule, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-2 bg-slate-900/40 rounded-lg text-[10px]"
                    >
                      <span className="text-slate-400">{rule.label}</span>
                      <ChevronRight className="h-3 w-3 text-brand-gold/50" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 bg-brand-gold/5 border-t border-slate-800 text-center">
              <p className="text-[10px] text-slate-500 italic">
                Real-time inspection of Zero Trust primitives at the Cloudflare
                Edge.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
