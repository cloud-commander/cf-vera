import { motion, AnimatePresence } from "framer-motion";
import { Shield, X, Lock, Zap } from "lucide-react";
import { useState, useEffect } from "react";
import { useSession } from "@/context/SessionContext";

export function ZTNAOverlay() {
  const { isAuthenticated, user } = useSession();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      const hasSeen = localStorage.getItem("vfg_seen_ztna_overlay");
      if (!hasSeen) {
        const timer = setTimeout(() => setIsVisible(true), 1500);
        return () => clearTimeout(timer);
      }
    }
  }, [isAuthenticated]);

  const dismiss = () => {
    setIsVisible(false);
    localStorage.setItem("vfg_seen_ztna_overlay", "true");
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-brand-dark/20 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200"
          >
            <div className="bg-brand-dark text-white p-6 relative">
              <button
                onClick={dismiss}
                className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="flex items-center space-x-3 mb-2">
                <Shield className="h-6 w-6 text-brand-gold" />
                <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">
                  Demo Education
                </span>
              </div>
              <h2 className="text-2xl font-serif font-bold">
                You just bypassed the VPN.
              </h2>
            </div>

            <div className="p-8 space-y-6">
              <p className="text-slate-600 leading-relaxed">
                Notice how you didn't have to launch a clunky agent or wait for
                a connection? That's{" "}
                <span className="text-brand-dark font-bold">
                  Clientless ZTNA
                </span>
                .
              </p>

              <div className="grid gap-4">
                <div className="flex items-start space-x-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="bg-brand-gold/10 p-2 rounded-xl">
                    <Lock className="h-5 w-5 text-brand-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-brand-dark">
                      Identity as the Perimeter
                    </h4>
                    <p className="text-xs text-slate-500">
                      Authentication happened at the Cloudflare Edge, not your
                      server's backend.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="bg-blue-500/10 p-2 rounded-xl">
                    <Zap className="h-5 w-5 text-blue-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-brand-dark">
                      Device Posture: {user?.device_posture}
                    </h4>
                    <p className="text-xs text-slate-500">
                      Cloudflare verified your{" "}
                      {user?.device_posture === "managed"
                        ? "WARP enrollment"
                        : "email"}{" "}
                      before allowing the connection.
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={dismiss}
                className="w-full py-4 bg-brand-dark text-white font-bold rounded-2xl hover:bg-slate-800 transition-colors"
              >
                Continue to Portal
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
