import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { DEMO_MESSAGES } from "@/constants/brand";
import { useCallback } from "react";

export function CTASection() {
  const handleDemoClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    toast("Demo Content", {
      description: DEMO_MESSAGES.ACCOUNT_DISABLED,
    });
  }, []);

  return (
    <section className="py-24 bg-brand-dark relative overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-10 mix-blend-overlay"></div>
      <div className="container relative z-10 text-center">
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6">
          Ready to elevate your financial future?
        </h2>
        <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">
          Join thousands of discerning clients who trust Vera Financial Group
          with their most critical assets.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button
            size="lg"
            className="bg-brand-gold text-brand-dark hover:bg-brand-gold/90 font-bold px-8 h-12"
            onClick={handleDemoClick}
          >
            Open an Account
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-white/20 text-white bg-transparent hover:bg-white/10 h-12"
            onClick={handleDemoClick}
          >
            Contact an Advisor
          </Button>
        </div>
      </div>
    </section>
  );
}
