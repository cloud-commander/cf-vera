import {
  Shield,
  ArrowRight,
  Globe,
  TrendingUp,
  Network,
  BarChart3,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useSession } from "@/context/SessionContext";
import { Button } from "@/components/ui/button";
import { useExperience } from "@/context/ExperienceContext";
import { useEffect } from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { SEO } from "@/components/common/SEO";

export function Portal() {
  const { isAuthenticated } = useSession();
  const { triggerMoment } = useExperience();

  useEffect(() => {
    if (isAuthenticated) {
      // Trigger Welcome Assurance on first authenticated landing
      triggerMoment("portal-welcome");
    }
  }, [isAuthenticated, triggerMoment]);

  if (!isAuthenticated) {
    return (
      <PageContainer>
        <div className="min-h-screen bg-brand-dark flex flex-col items-center justify-center text-white space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-gold"></div>
          <p className="text-slate-400 font-mono text-sm">
            Authenticating via Cloudflare Access...
          </p>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <SEO
        title="Intranet Portal"
        description="Secure access to internal resources and applications."
        noindex={true} // Internal page, should not be indexed even if robots.txt is ignored
      />
      <div className="min-h-screen bg-slate-50 pt-24 pb-12">
        <div className="container max-w-5xl px-6 md:px-8">
          {/* Intranet Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <Shield className="h-5 w-5 text-brand-gold" />
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                  Secure Corporate Network
                </span>
              </div>
              <h1 className="text-4xl font-serif font-bold text-brand-dark mb-2">
                Vera Intranet
              </h1>
              <p className="text-slate-500">
                Centralised hub for corporate resources, policies, and
                announcements.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Main Content Area */}
            <div className="md:col-span-2 space-y-8">
              {/* Workspace Launcher */}
              <div className="bg-brand-dark rounded-3xl p-8 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-brand-gold/20 transition-all duration-700"></div>

                <h2 className="text-2xl font-serif font-bold text-white mb-4 relative z-10">
                  Digital Workspace
                </h2>
                <p className="text-slate-400 mb-8 max-w-md relative z-10">
                  Access your authorized applications, dashboards, and tools via
                  the secure Zero Trust gateway.
                </p>

                <Button
                  asChild
                  className="bg-brand-gold text-brand-dark hover:bg-white font-bold h-12 px-8 rounded-xl relative z-10"
                >
                  <Link to="/internal/workspace">
                    Launch Workspace <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>

              {/* Executive Insights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Link
                  to="/internal/roi"
                  className="group p-6 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-all border-l-4 border-l-brand-gold"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 bg-brand-gold/10 rounded-lg text-brand-gold">
                      <TrendingUp className="h-5 w-5" />
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-300 group-hover:text-brand-gold group-hover:translate-x-1 transition-all" />
                  </div>
                  <h3 className="font-bold text-brand-dark mb-1">
                    ROI Calculator
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Quantify the cost savings of legacy VPN consolidation.
                  </p>
                </Link>

                <Link
                  to="/internal/architecture"
                  className="group p-6 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-all border-l-4 border-l-brand-dark"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 bg-slate-100 rounded-lg text-brand-dark">
                      <Network className="h-5 w-5" />
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-300 group-hover:text-brand-dark group-hover:translate-x-1 transition-all" />
                  </div>
                  <h3 className="font-bold text-brand-dark mb-1">
                    Reference Architecture
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Interactive visualisation of the target Cloudflare Zero
                    Trust patterns.
                  </p>
                </Link>

                <Link
                  to="/internal/zt-comparison"
                  className="group p-6 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-all border-l-4 border-l-brand-gold"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 bg-brand-gold/10 rounded-lg text-brand-gold">
                      <BarChart3 className="h-5 w-5" />
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-300 group-hover:text-brand-gold group-hover:translate-x-1 transition-all" />
                  </div>
                  <h3 className="font-bold text-brand-dark mb-1">
                    Zero Trust Value Prop
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Why Zero Trust wins over legacy VPN & competitors.
                  </p>
                </Link>

                <Link
                  to="/internal/setup-guide"
                  className="group p-6 bg-brand-gold/5 border border-brand-gold/20 rounded-2xl shadow-sm hover:shadow-md transition-all border-l-4 border-l-brand-gold"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 bg-brand-gold/10 rounded-lg text-brand-gold">
                      <Shield className="h-5 w-5" />
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-300 group-hover:text-brand-gold group-hover:translate-x-1 transition-all" />
                  </div>
                  <h3 className="font-bold text-brand-dark mb-1">
                    Setup Guide
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Step-by-step roadmap for Zero Trust implementation.
                  </p>
                </Link>
              </div>

              {/* News Feed */}
              <div>
                <h3 className="font-bold text-brand-dark mb-4 flex items-center">
                  <Globe className="h-4 w-4 mr-2 text-slate-400" />
                  Corporate News
                </h3>
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                  <div className="space-y-6">
                    <div className="pb-6 border-b border-slate-100 last:border-0 last:pb-0">
                      <div className="text-xs text-brand-gold font-bold mb-1">
                        ANNOUNCEMENT
                      </div>
                      <h4 className="font-bold text-slate-800 mb-2">
                        Vera Financial Group Completes Aura Pay Acquisition
                      </h4>
                      <p className="text-sm text-slate-500 leading-relaxed mb-3">
                        We are thrilled to welcome the Aura team to the Vera
                        family. Integration of the Aura Pay Engine is underway.
                      </p>
                      <Link
                        to="/about"
                        className="text-xs font-bold text-brand-dark hover:text-brand-gold"
                      >
                        Read full story &rarr;
                      </Link>
                    </div>
                    <div className="pb-6 border-b border-slate-100 last:border-0 last:pb-0">
                      <div className="text-xs text-slate-400 font-bold mb-1">
                        IT UPDATE
                      </div>
                      <h4 className="font-bold text-slate-800 mb-2">
                        New Zero Trust Access Policy
                      </h4>
                      <p className="text-sm text-slate-500 leading-relaxed">
                        Effective immediately, access to high-risk internal
                        applications requires a managed device posture via the
                        Cloudflare WARP client.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar - Policy Center */}
            <div className="space-y-6">
              {/* Policy Center */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                <h3 className="font-bold text-brand-dark mb-4 flex items-center">
                  <FileTextIcon className="h-4 w-4 mr-2 text-slate-400" />
                  Policy Centre
                </h3>
                <ul className="space-y-3">
                  {[
                    { title: "Hybrid Working Policy", id: "hybrid-working" },
                    { title: "Leave & Absence", id: "leave-policy" },
                    { title: "Expenses Policy", id: "expenses-policy" },
                    { title: "Benefits & Mobility", id: "benefits-mobility" },
                    { title: "Compensation & Bonus", id: "compensation-bonus" },
                  ].map((policy) => (
                    <li
                      key={policy.id}
                      className="flex items-center justify-between group cursor-pointer p-2 hover:bg-slate-50 rounded-lg transition-colors"
                    >
                      <Link
                        to={`/internal/policy/${policy.id}`}
                        className="flex items-center w-full"
                      >
                        <div className="h-8 w-8 bg-slate-100 text-slate-400 rounded-lg flex items-center justify-center mr-3 group-hover:bg-brand-gold/10 group-hover:text-brand-gold transition-colors">
                          <FileTextIcon className="h-4 w-4" />
                        </div>
                        <span className="text-sm font-bold text-slate-600 group-hover:text-brand-dark transition-colors flex-grow">
                          {policy.title}
                        </span>
                        <span className="text-xs text-slate-400 group-hover:text-brand-gold">
                          View
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick Links */}
              <div className="bg-slate-900 text-white rounded-2xl p-6">
                <h3 className="font-bold mb-4 text-brand-gold">Quick Links</h3>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li className="hover:text-white cursor-pointer transition-colors">
                    &rarr; IT Helpdesk Portal
                  </li>
                  <li className="hover:text-white cursor-pointer transition-colors">
                    &rarr; Submit Expense Report
                  </li>
                  <li className="hover:text-white cursor-pointer transition-colors">
                    &rarr; Brand Asset Library
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}

function FileTextIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M10 9H8" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
    </svg>
  );
}
