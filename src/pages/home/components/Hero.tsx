import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

import { ArrowRight, Shield } from "lucide-react";
import { BRAND_STRINGS } from "@/constants/brand";
import { getAppUrl } from "@/constants/domains";

import heroBg from "@/assets/hero-bg.png";

export function Hero() {
  return (
    <section className="relative w-full min-h-[90vh] bg-brand-dark text-white overflow-hidden flex items-center justify-center">
      <div
        className="absolute inset-0 z-0 opacity-40 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroBg})`,
          // @ts-expect-error - fetchpriority is a new browser hint
          fetchpriority: "high",
        }}
      />
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none bg-noise mix-blend-overlay"></div>
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-brand-dark via-brand-dark/85 to-transparent"></div>
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent"></div>

      <div className="container relative z-10 flex flex-col md:flex-row items-center justify-between gap-12 py-20">
        <div className="max-w-2xl space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center rounded-full border border-brand-gold/40 bg-brand-gold/10 px-4 py-1.5 text-sm text-[#ffcd85] backdrop-blur-md shadow-[0_0_15px_rgba(226,177,112,0.1)]"
          >
            <span className="flex h-2 w-2 rounded-full bg-brand-gold mr-2 animate-pulse shadow-[0_0_10px_#e2b170]"></span>
            <span className="font-semibold tracking-wide uppercase text-xs">
              {BRAND_STRINGS.ACQUISITION_LABEL}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl font-serif font-bold tracking-tight sm:text-7xl text-white leading-tight drop-shadow-2xl"
          >
            The Future of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-[#fbf2c0] to-brand-gold relative">
              Global Finance
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl text-slate-300 max-w-lg leading-relaxed font-light tracking-wide"
          >
            {BRAND_STRINGS.HERO_DESCRIPTION}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 pt-6"
          >
            <Button
              size="lg"
              className="bg-brand-gold text-brand-dark hover:bg-[#c29250] font-bold h-14 px-8 text-lg rounded-full shadow-[0_0_30px_-5px_#e2b170] transition-all hover:scale-105 hover:shadow-[0_0_40px_-5px_#e2b170]"
              onClick={() => {
                window.location.href = getAppUrl();
              }}
            >
              <span>
                Read the Announcement{" "}
                <ArrowRight className="ml-2 h-5 w-5 inline" />
              </span>
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="hidden md:block relative perspective-1000"
        >
          <div className="relative w-[420px] h-[320px] bg-white/5 backdrop-blur-2xl rounded-2xl border border-white/10 p-8 shadow-2xl transform rotate-y-12 hover:rotate-y-0 transition-transform duration-700 overflow-hidden group">
            <div className="absolute inset-0 bg-noise opacity-[0.03] mix-blend-overlay"></div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute inset-0 rounded-2xl border border-white/20 shadow-[inset_0_0_20px_rgba(255,255,255,0.05)]"></div>

            <div className="relative z-10 flex items-center justify-between mb-10">
              <div className="flex items-center space-x-2">
                <div className="h-3 w-3 rounded-full bg-red-500/80"></div>
                <div className="h-3 w-3 rounded-full bg-yellow-500/80"></div>
                <div className="h-3 w-3 rounded-full bg-green-500/80"></div>
              </div>
              <div className="h-10 w-10 flex items-center justify-center rounded-full bg-brand-gold/20 border border-brand-gold/30">
                <Shield className="h-5 w-5 text-brand-gold" />
              </div>
            </div>

            <div className="relative z-10 space-y-6">
              <div className="flex justify-between items-center">
                <div className="h-2 w-24 bg-white/10 rounded-full"></div>
                <div className="h-2 w-12 bg-green-500/50 rounded-full"></div>
              </div>
              <div className="h-px w-full bg-gradient-to-r from-white/20 to-transparent"></div>
              <div className="space-y-3">
                <div className="h-3 w-3/4 bg-white/5 rounded animate-pulse"></div>
                <div className="h-3 w-1/2 bg-white/5 rounded animate-pulse delay-75"></div>
              </div>
            </div>

            <div className="relative z-10 mt-10 flex justify-between items-end">
              <div>
                <div className="text-xs font-medium text-slate-400 mb-1 tracking-wider uppercase">
                  Current Balance
                </div>
                <div className="text-4xl font-serif text-white tracking-tight drop-shadow-lg">
                  $2,450,000.00
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
