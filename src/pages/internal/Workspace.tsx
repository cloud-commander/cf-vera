import { Globe, ArrowRight, Key, Lock, User, Smartphone } from "lucide-react";
import { Link } from "react-router-dom";
import { useSession } from "@/context/SessionContext";
import { useExperience } from "@/context/ExperienceContext";
import { PageContainer } from "@/components/layout/PageContainer";
import { useEffect } from "react";
import { SEO } from "@/components/common/SEO";

export function Workspace() {
  const { user } = useSession();
  const { triggerMoment } = useExperience();

  useEffect(() => {
    triggerMoment("warp-latency");
    triggerMoment("least-privilege");
  }, [triggerMoment]);

  return (
    <PageContainer>
      <SEO
        title="Digital Workspace"
        description="Vera Financial Group Digital Workspace and Application Launcher."
        noindex={true}
      />
      <div className="min-h-screen bg-slate-50 pt-24 pb-12">
        <div className="container max-w-6xl">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h1 className="text-4xl font-serif font-bold text-brand-dark mb-2">
                Digital Workspace
              </h1>
              <p className="text-slate-500">
                Welcome back,{" "}
                <span className="text-brand-dark font-semibold">
                  {user?.name}
                </span>
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-200 flex items-center space-x-3">
                <div
                  className={`h-2 w-2 rounded-full ${user?.device_posture === "managed" ? "bg-green-500 shadow-[0_0_8px_#22c55e]" : "bg-amber-500 shadow-[0_0_8px_#f59e0b]"}`}
                ></div>
                <div className="text-xs">
                  <div className="text-slate-400 font-bold uppercase tracking-tighter scale-90 -ml-1">
                    Posture
                  </div>
                  <div className="font-bold text-slate-700">
                    {user?.device_posture?.toUpperCase()}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Primary Apps */}
            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <AppCard
                title="HR Information System"
                desc="Payroll, benefits, and employee directory."
                path="/internal/hr"
                icon={<User className="h-6 w-6" />}
                badge="Internal"
              />
              <AppCard
                title="Aura Pay Dashboard"
                desc="Payment infrastructure & migration metrics."
                path="/internal/aura"
                icon={<Globe className="h-6 w-6" />}
                badge="M&A Hub"
                color="border-brand-gold/30"
                requiresPosture="managed"
              />
              <AppCard
                title="Institutional Trading"
                desc="Legacy execution engine (Access Required)."
                path="#"
                isDemo
                icon={<ActivityIcon className="h-6 w-6" />}
              />
              <AppCard
                title="Policy Repository"
                desc="Regulatory compliance archive."
                path="#"
                isDemo
                icon={<FileTextIcon className="h-6 w-6" />}
              />
            </div>

            {/* Sidebar Stats */}
            <div className="space-y-6">
              <div className="bg-brand-dark text-white p-8 rounded-3xl shadow-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/10 rounded-full blur-3xl transition-all group-hover:bg-brand-gold/20"></div>
                <Key className="h-8 w-8 text-brand-gold mb-6" />
                <h3 className="text-xl font-serif font-bold mb-4">
                  Identity Verification
                </h3>
                <div className="space-y-4 text-sm text-slate-400">
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span>Email</span>
                    <span className="text-white font-mono">{user?.email}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span>Role</span>
                    <span className="text-brand-gold font-bold">
                      {user?.access_role}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span>Access Method</span>
                    <span className="text-white">OTP + JWT</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                <div className="flex items-center space-x-2 mb-4">
                  <Smartphone className="h-4 w-4 text-slate-400" />
                  <h4 className="text-sm font-bold text-slate-700">
                    Device Insights
                  </h4>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {user?.device_posture === "managed"
                    ? "WARP client active. Disk encryption verified. Full access granted."
                    : "Accessing via unmanaged device. Restricted to browser-based HTML5 sessions only."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}

interface AppCardProps {
  title: string;
  desc: string;
  path: string;
  icon: React.ReactNode;
  isDemo?: boolean;
  badge?: string;
  color?: string;
  requiresPosture?: "managed" | "unmanaged";
}

function AppCard({
  title,
  desc,
  path,
  icon,
  isDemo,
  badge,
  color,
  requiresPosture,
}: AppCardProps) {
  const { user } = useSession();
  const isLocked = requiresPosture && user?.device_posture !== requiresPosture;

  const content = (
    <div
      className={`p-8 bg-white border ${color || "border-slate-200"} rounded-3xl transition-all duration-300 ${isDemo || isLocked ? "opacity-60 grayscale cursor-not-allowed" : "hover:shadow-xl hover:-translate-y-1 hover:border-brand-gold/20 cursor-pointer"} group h-full flex flex-col relative overflow-hidden`}
    >
      {isLocked && (
        <div className="absolute inset-0 bg-slate-50/50 backdrop-blur-[1px] flex items-center justify-center z-10">
          <div className="bg-white px-4 py-2 rounded-xl shadow-lg border border-slate-200 flex items-center space-x-2 animate-in fade-in zoom-in duration-300">
            <Lock className="h-4 w-4 text-amber-500" />
            <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">
              Secure Access Required
            </span>
          </div>
        </div>
      )}
      <div className="flex justify-between items-start mb-6">
        <div className="p-4 bg-slate-50 rounded-2xl group-hover:bg-brand-gold/10 transition-colors">
          {icon}
        </div>
        {badge && (
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 p-1 px-2 border border-slate-100 rounded-md">
            {badge}
          </span>
        )}
      </div>
      <h3 className="text-xl font-serif font-bold text-brand-dark mb-2 group-hover:text-brand-gold transition-colors">
        {title}
      </h3>
      <p className="text-sm text-slate-500 leading-relaxed flex-grow">{desc}</p>
      {!isDemo && !isLocked && (
        <div className="mt-6 flex items-center text-xs font-bold text-brand-gold opacity-0 group-hover:opacity-100 transition-all">
          Launch Application <ArrowRight className="ml-2 h-4 w-4" />
        </div>
      )}
      {isLocked && (
        <div className="mt-6 text-[10px] text-slate-500 font-medium italic">
          Requires Warp client for ZTNA tunnel.
        </div>
      )}
    </div>
  );

  return isDemo || isLocked ? content : <Link to={path}>{content}</Link>;
}

function ActivityIcon(props: React.SVGProps<SVGSVGElement>) {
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
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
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
