import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, Lightbulb, ShieldCheck, Info } from "lucide-react";
import { useExperience } from "@/context/ExperienceContext";

export function ExperienceOverlay() {
  const { activeMoment, dismissMoment } = useExperience();

  if (!activeMoment) return null;

  return (
    <AnimatePresence>
      {activeMoment && (
        <>
          {/* Main Lesson Modal (Centered) */}
          {activeMoment.type === "lesson" && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-brand-dark/40 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200"
              >
                <div className="bg-brand-dark text-white p-6 relative">
                  <button
                    onClick={dismissMoment}
                    className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="p-2 bg-brand-gold/20 rounded-lg border border-brand-gold/30">
                      <Lightbulb className="h-5 w-5 text-brand-gold" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">
                      Experience Moment
                    </span>
                  </div>
                  <h2 className="text-2xl font-serif font-bold leading-tight">
                    {activeMoment.title}
                  </h2>
                </div>
                <div className="p-8 space-y-6">
                  <p className="text-slate-600 leading-relaxed text-base">
                    {activeMoment.description}
                  </p>
                  <button
                    onClick={dismissMoment}
                    className="w-full py-4 bg-slate-50 hover:bg-slate-100 text-brand-dark font-bold rounded-2xl transition-colors border border-slate-200 flex items-center justify-center group"
                  >
                    Got it{" "}
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform text-slate-400" />
                  </button>
                </div>
              </motion.div>
            </div>
          )}

          {/* Assurance Sidebar / Toast (Right Aligned) */}
          {(activeMoment.type === "assurance" ||
            activeMoment.type === "both") && (
            <motion.div
              initial={{ opacity: 0, x: 100, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 100, scale: 0.9 }}
              className={`fixed ${activeMoment.type === "both" ? "bottom-6 right-6 z-[110]" : "top-24 right-6 z-[60]"} w-96 bg-white rounded-xl shadow-2xl border border-brand-gold/20 overflow-hidden`}
            >
              <div className="bg-brand-dark px-4 py-2 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-xl">{activeMoment.avatar || "👤"}</span>
                  <span className="text-white font-bold text-xs tracking-wider uppercase">
                    {activeMoment.executive} ASSURANCE
                  </span>
                </div>
                <button
                  onClick={dismissMoment}
                  className="text-white/40 hover:text-white transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="p-5">
                {activeMoment.type === "both" && (
                  <div className="mb-4 bg-brand-gold/5 p-3 rounded-lg border border-brand-gold/10">
                    <p className="text-slate-600 text-xs italic leading-relaxed">
                      {activeMoment.description}
                    </p>
                  </div>
                )}
                <h4 className="text-brand-dark font-bold text-sm mb-2 flex items-center">
                  <ShieldCheck className="h-4 w-4 text-brand-gold mr-2" />
                  {activeMoment.title}
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {activeMoment.message}
                </p>
                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center text-[10px] text-slate-400">
                    <Info className="h-3 w-3 mr-1" />
                    Vera Unified Experience
                  </div>
                  <button
                    onClick={dismissMoment}
                    className="text-brand-gold font-bold text-[10px] uppercase tracking-widest hover:text-brand-dark transition-colors"
                  >
                    Understood
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </>
      )}
    </AnimatePresence>
  );
}
