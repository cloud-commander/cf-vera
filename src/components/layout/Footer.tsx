import { toast } from "sonner";
import { BRAND_STRINGS, DEMO_MESSAGES } from "@/constants/brand";
import { FOOTER_SECTIONS } from "@/constants/navigation";
import { useCallback } from "react";

export function Footer() {
  const handleDemoClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    toast("Demo Content", {
      description: DEMO_MESSAGES.LINK_DISPLAY_ONLY,
    });
  }, []);

  return (
    <footer className="bg-brand-dark border-t border-white/10 pt-16 pb-8">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <img
                src="/vera-icon.svg"
                alt="Vera Financial"
                className="h-6 w-6"
              />
              <span className="font-serif font-bold text-lg text-white">
                {BRAND_STRINGS.NAME}
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Global financial leadership for the digital age. Trusted by
              institutions, corporations, and individuals worldwide.
            </p>
          </div>

          {/* Links Columns */}
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.title} className="space-y-4">
              <h4 className="font-semibold text-white">{section.title}</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={handleDemoClick}
                      className="hover:text-brand-gold transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} {BRAND_STRINGS.FULL_NAME}. All
            rights reserved.
          </p>
          <div className="flex items-center space-x-6 text-xs uppercase tracking-widest opacity-60">
            <span>London</span>
            <span>New York</span>
            <span>Singapore</span>
            <span>Zurich</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
