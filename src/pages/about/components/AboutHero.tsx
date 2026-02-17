import { motion } from "framer-motion";

export function AboutHero() {
  return (
    <section className="relative py-24 bg-brand-dark text-white overflow-hidden">
      <div
        className="absolute inset-0 z-0 opacity-20 bg-cover bg-center bg-noise"
        style={{ backgroundImage: 'url("/src/assets/hero-bg.png")' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/50 to-brand-dark z-0" />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 tracking-tight">
            A Unified <span className="text-brand-gold italic">Vision</span>
          </h1>
          <p className="text-xl text-slate-300 font-light leading-relaxed max-w-2xl">
            Vera Financial Group is proud to announce the formal acquisition of
            Aura Pay, marking a pivotal moment in the evolution of global
            institutional finance.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
