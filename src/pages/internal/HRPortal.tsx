import {
  UserCircle,
  Search,
  FileText,
  ArrowLeft,
  Shield,
  LogOut,
} from "lucide-react";
import { Link } from "react-router-dom";
import { HR_EMPLOYEES } from "@/constants/mockInternalData";
import { PageContainer } from "@/components/layout/PageContainer";
import { useSession } from "@/context/SessionContext";
import { Button } from "@/components/ui/button";

import { useExperience } from "@/context/ExperienceContext";
import { useEffect } from "react";
import { SEO } from "@/components/common/SEO";

export function HRPortal() {
  const { logout } = useSession();
  const { triggerMoment } = useExperience();

  useEffect(() => {
    triggerMoment("integration-onboarding");
  }, [triggerMoment]);

  return (
    <PageContainer>
      <SEO
        title="HR Portal"
        description="Human Resources Information System and Employee Directory."
        noindex={true}
      />
      <div className="min-h-screen bg-slate-50 pt-24 pb-12">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <Link
                to="/internal"
                className="p-2 hover:bg-slate-200 rounded-full transition-colors"
              >
                <ArrowLeft className="h-6 w-6 text-slate-600" />
              </Link>
              <div>
                <h1 className="text-3xl font-serif font-bold text-brand-dark">
                  HR Information System
                </h1>
                <p className="text-slate-500">
                  Employee Management & Integration Hub
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-brand-gold/10 px-4 py-2 rounded-lg border border-brand-gold/20">
                <Shield className="h-4 w-4 text-brand-gold" />
                <span className="text-xs font-bold text-brand-gold uppercase tracking-wider">
                  Access Level: Staff
                </span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={logout}
                className="text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg h-10 w-10 p-0"
              >
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              {/* Employee Directory */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                  <h2 className="font-bold text-brand-dark flex items-center">
                    <UserCircle className="h-5 w-5 mr-2 text-brand-gold" />
                    Employee Directory
                  </h2>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search assets..."
                      className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold/20"
                    />
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                      <tr>
                        <th className="px-6 py-4 font-semibold">Employee</th>
                        <th className="px-6 py-4 font-semibold">Department</th>
                        <th className="px-6 py-4 font-semibold">Status</th>
                        <th className="px-6 py-4 font-semibold">ID</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {HR_EMPLOYEES.map((emp) => (
                        <tr
                          key={emp.id}
                          className="hover:bg-slate-50 transition-colors"
                        >
                          <td className="px-6 py-4">
                            <div className="font-medium text-brand-dark">
                              {emp.name}
                            </div>
                            <div className="text-xs text-slate-500">
                              {emp.role}
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-600">
                            {emp.department}
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                                emp.status === "Active"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-amber-100 text-amber-700"
                              }`}
                            >
                              {emp.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-xs font-mono text-slate-400">
                            {emp.id}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Side Information / RAG Content */}
            <div className="space-y-6">
              <div className="bg-brand-dark text-white p-6 rounded-2xl shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <h3 className="text-lg font-serif font-bold mb-4 flex items-center">
                  <FileText className="h-5 w-5 mr-2 text-brand-gold" />
                  Integration Policy
                </h3>
                <div className="space-y-4 text-slate-300 text-sm leading-relaxed">
                  <p>
                    <strong className="text-brand-gold">
                      M&A Protocol 14.2:
                    </strong>{" "}
                    All Aura Pay staff transitioning to Vera UK contracts must
                    complete the "Institutional Compliance" module by Q3.
                  </p>
                  <p>
                    Relocation benefits for the Edinburgh PoP migration are
                    currently under review. Please refer to document{" "}
                    <code>VFG-2026-RELOC</code>.
                  </p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <h3 className="font-bold text-brand-dark mb-4">
                  Relocation FAQs
                </h3>
                <ul className="space-y-3 text-sm text-slate-600">
                  <li className="flex items-start">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-gold mt-1.5 mr-3"></span>
                    Edinburgh office capacity updates
                  </li>
                  <li className="flex items-start">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-gold mt-1.5 mr-3"></span>
                    Pension merger timeline
                  </li>
                  <li className="flex items-start">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-gold mt-1.5 mr-3"></span>
                    Health insurance portability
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
