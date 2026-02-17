import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { LogOut, User } from "lucide-react";
import { useEffect, useState, useCallback } from "react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { MAIN_NAV } from "@/constants/navigation";
import { BRAND_STRINGS, DEMO_MESSAGES } from "@/constants/brand";
import { useSession } from "@/context/SessionContext";
import { getAppUrl } from "@/constants/domains";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { isAuthenticated, logout, user } = useSession();
  const location = useLocation();
  const isInternal =
    location.pathname.startsWith("/internal") ||
    window.location.hostname.startsWith("app.");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleDemoClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    toast.info(DEMO_MESSAGES.DEMO_MODE, {
      description: DEMO_MESSAGES.FEATURE_LOCKED,
    });
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        isScrolled || isInternal
          ? "bg-brand-dark/90 backdrop-blur-md border-b border-brand-gold/10 shadow-lg py-2"
          : "bg-transparent border-transparent py-4",
      )}
    >
      <div className="container flex items-center h-14 px-6 md:px-8">
        <div className="mr-8 hidden md:flex">
          <Link to="/" className="mr-8 flex items-center space-x-2 group">
            <img
              src="/vera-icon.svg"
              alt="Vera Financial"
              className="h-8 w-8 transition-transform group-hover:scale-110"
            />
            <span className="hidden font-serif font-bold text-xl sm:inline-block tracking-tight text-white">
              {BRAND_STRINGS.NAME}
            </span>
          </Link>
          <nav className="flex items-center space-x-8 text-sm font-medium">
            {MAIN_NAV.map((item) =>
              item.isDemo ? (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={handleDemoClick}
                  className="transition-colors text-slate-200 hover:text-brand-gold"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.href}
                  className="transition-colors text-slate-200 hover:text-brand-gold"
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none"></div>
          <nav className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDemoClick}
              className="text-slate-300 hover:text-white hover:bg-white/10 hidden sm:inline-flex"
            >
              Contact
            </Button>
            {isAuthenticated ? (
              <div className="flex items-center space-x-3">
                <Link
                  to="/internal"
                  className="flex items-center space-x-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg hover:bg-white/10 transition-colors"
                >
                  <User className="h-4 w-4 text-brand-gold" />
                  <span className="text-xs font-bold text-white uppercase tracking-wider hidden lg:inline">
                    {user?.name?.split(".")[0] || "Staff"}
                  </span>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.preventDefault();
                    logout();
                  }}
                  className="text-slate-300 hover:text-red-400 hover:bg-red-400/10"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <Button
                asChild
                variant="outline"
                size="sm"
                className="border-brand-gold/50 text-brand-gold bg-transparent hover:bg-brand-gold hover:text-brand-dark transition-all"
              >
                <a href={getAppUrl()}>Intranet</a>
              </Button>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
