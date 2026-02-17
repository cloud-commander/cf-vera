import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

/**
 * Narrative section detailing the acquisition.
 *
 * VISION:
 * - High-contrast imagery: Symbolizes the "sovereign-grade" trust of traditional banking.
 * - Backdrop blur: Maintains focus on text while hinting at a futuristic headquarters environment.
 */
export function Narrative() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-serif font-bold text-brand-dark mb-8">
              Legacy Meets the <br />
              <span className="text-brand-gold">Next Generation</span>
            </h2>
            <div className="space-y-6 text-slate-600 leading-relaxed text-lg">
              <p>
                For over a century, Vera Financial Group has stood as a bastion
                of traditional banking excellence—providing stability, trust,
                and bespoke advisory to the world's most significant
                institutions.
              </p>
              <p>
                The acquisition of Aura Pay represents the integration of Vera's
                heritage with the agility of cloud-native infrastructure. We are
                not just adopting technology; we are redefining the speed of
                commerce.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl border border-slate-100 group"
          >
            <div
              className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{
                backgroundImage: 'url("/src/assets/strategic-alliance.png")',
              }}
            />
            <div className="absolute inset-0 bg-brand-dark/40 z-10" />
            <div className="relative z-20 h-full flex items-center justify-center p-8 text-center">
              <div className="p-8 bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 shadow-2xl">
                <ShieldCheck className="h-16 w-16 text-brand-gold mx-auto mb-6 drop-shadow-[0_0_15px_rgba(226,177,112,0.5)]" />
                <h3 className="font-serif font-bold text-2xl text-white mb-2">
                  Heritage Guaranteed
                </h3>
                <p className="text-sm text-slate-200">
                  Every Aura transaction is backed by the sovereign-grade
                  security protocols of Vera Financial Group.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
