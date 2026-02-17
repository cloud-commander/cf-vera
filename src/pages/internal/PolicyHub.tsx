import { motion } from "framer-motion";
import {
  FileText,
  Search,
  Shield,
  ArrowRight,
  ExternalLink,
  Bookmark,
} from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/button";

import { useExperience } from "@/context/ExperienceContext";
import { useEffect } from "react";
import { SEO } from "@/components/common/SEO";

export function PolicyHub() {
  const { triggerMoment } = useExperience();

  useEffect(() => {
    triggerMoment("hr-policy-hub");
  }, [triggerMoment]);

  const policies = [
    {
      id: "hybrid-working",
      title: "Hybrid Working Framework",
      category: "Operations",
      description: "Guidelines for remote and office-based collaboration.",
      status: "Verified",
    },
    {
      id: "security-policy",
      title: "Information Security Policy",
      category: "Compliance",
      description: "Mandatory protocols for data handling and device posture.",
      status: "Critical",
    },
    {
      id: "expenses-policy",
      title: "Global Expenses Policy",
      category: "Finance",
      description: "Reimbursement criteria for travel and remote equipment.",
      status: "Verified",
    },
  ];

  return (
    <PageContainer>
      <SEO
        title="Policy Hub"
        description="Centralised access to Vera Financial Group corporate policies."
        noindex={true}
      />
      <div className="min-h-screen bg-slate-50 pt-24 pb-12">
        <div className="container max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <Bookmark className="h-5 w-5 text-brand-gold" />
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                  Compliance Gateway
                </span>
              </div>
              <h1 className="text-4xl font-serif font-bold text-brand-dark mb-4">
                Vera Policy Hub
              </h1>
              <p className="text-slate-500 max-w-xl text-lg">
                Access the latest corporate policies. Integrated with Vera AI
                for real-time natural language query resolution.
              </p>
            </div>
            <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search policies via Vera AI..."
                className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-gold/50 transition-all text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {policies.map((policy, i) => (
              <motion.div
                key={policy.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm hover:shadow-xl transition-all group flex flex-col h-full"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="h-12 w-12 bg-slate-50 rounded-2xl flex items-center justify-center group-hover:bg-brand-gold/10 transition-colors">
                    <FileText className="h-6 w-6 text-brand-dark group-hover:text-brand-gold transition-colors" />
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                      policy.status === "Critical"
                        ? "bg-red-50 text-red-600 border border-red-100"
                        : "bg-green-50 text-green-600 border border-green-100"
                    }`}
                  >
                    {policy.status}
                  </span>
                </div>

                <div className="flex-1">
                  <div className="text-[10px] font-bold text-brand-gold uppercase tracking-tighter mb-2">
                    {policy.category}
                  </div>
                  <h3 className="text-xl font-serif font-bold text-brand-dark mb-3">
                    {policy.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-8">
                    {policy.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                  <Button
                    variant="ghost"
                    className="p-0 h-auto text-brand-gold font-bold text-xs hover:bg-transparent group"
                  >
                    View Policy
                    <ArrowRight className="ml-2 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-slate-400 hover:text-brand-dark"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              </motion.div>
            ))}

            {/* AI Integration Card */}
            <div className="lg:col-span-3 bg-brand-dark rounded-3xl p-10 mt-8 text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12 group">
              <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-brand-gold/10 transition-all duration-700"></div>

              <div className="relative max-w-xl">
                <div className="inline-flex items-center px-3 py-1 bg-brand-gold/20 rounded-full border border-brand-gold/30 mb-6">
                  <Shield className="h-4 w-4 text-brand-gold mr-2" />
                  <span className="text-[10px] font-bold text-brand-gold uppercase tracking-widest">
                    Vera Agent Integrated
                  </span>
                </div>
                <h2 className="text-3xl font-serif font-bold mb-4">
                  Have questions about these policies?
                </h2>
                <p className="text-slate-400 text-lg">
                  Vera AI can answer complex questions about employee benefits,
                  remote working eligibility, and travel reimbursement
                  instantly.
                </p>
              </div>

              <div className="relative">
                <Button className="bg-brand-gold hover:bg-brand-gold/90 text-brand-dark font-bold px-8 py-6 rounded-2xl text-lg h-auto shadow-xl group">
                  Ask Vera AI
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
