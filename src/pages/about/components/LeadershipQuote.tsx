import { motion } from "framer-motion";

export function LeadershipQuote() {
  return (
    <section className="py-32 bg-brand-dark text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-10" />
      <div className="container relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-brand-gold text-6xl font-serif mb-8 italic">
            "
          </div>
          <blockquote className="text-3xl md:text-4xl font-serif leading-tight mb-8 max-w-4xl mx-auto italic">
            "We are not merely buying a technology company. We are integrating a
            new philosophy of banking—one where security is invisible and
            opportunity is instant."
          </blockquote>
          <cite className="text-brand-gold font-bold not-italic tracking-widest uppercase text-sm">
            — Joint Executive Leadership Statement
          </cite>
        </motion.div>
      </div>
    </section>
  );
}
