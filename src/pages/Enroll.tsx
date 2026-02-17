import { motion } from "framer-motion";
import {
  Shield,
  Download,
  CheckCircle,
  Smartphone,
  Laptop,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/button";
import { useSession } from "@/context/SessionContext";
import { useState, useEffect } from "react";
import { useExperience } from "@/context/ExperienceContext";
import { SEO } from "@/components/common/SEO";

export function Enroll() {
  const { user, enroll } = useSession();
  const navigate = useNavigate();
  const [isEnrolling, setIsEnrolling] = useState(false);
  const { triggerMoment } = useExperience();

  useEffect(() => {
    triggerMoment("device-posture");
  }, [triggerMoment]);

  const handleEnroll = async () => {
    setIsEnrolling(true);

    // Simulate download and install time
    await new Promise((resolve) => setTimeout(resolve, 2000));

    enroll();
    setIsEnrolling(false);

    // Redirect back to workspace after short delay
    setTimeout(() => {
      navigate("/internal/workspace");
    }, 1500);
  };

  if (!user) {
    return (
      <PageContainer>
        <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Authentication Required</h1>
            <Button asChild>
              <Link to="/internal">Go to Login</Link>
            </Button>
          </div>
        </div>
      </PageContainer>
    );
  }

  const isManaged = user.device_posture === "managed";

  return (
    <PageContainer>
      <SEO
        title="Device Enrollment"
        description="Enroll your device in the Vera Zero Trust network."
        noindex={true}
      />
      <div className="min-h-screen bg-slate-950 pt-24 pb-12 text-white flex items-center justify-center">
        <div className="container max-w-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/[0.02] border border-white/10 rounded-3xl p-8 backdrop-blur-xl shadow-2xl"
          >
            <div className="text-center mb-8">
              <div className="h-20 w-20 bg-brand-gold/10 rounded-2xl flex items-center justify-center border border-brand-gold/20 mx-auto mb-6">
                <Shield className="h-10 w-10 text-brand-gold" />
              </div>
              <h1 className="text-3xl font-serif font-bold mb-2">
                Device Enrollment
              </h1>
              <p className="text-slate-400 text-sm">
                Get full access to the Aura engine in 2 minutes. This secure
                profile replaces the legacy VPN and grants you instant access to
                internal tools based on your device health.
              </p>
            </div>

            {isManaged ? (
              <div className="bg-green-500/10 border border-green-500/20 rounded-2xl p-6 text-center mb-6">
                <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-green-400 mb-2">
                  Device Verified
                </h3>
                <p className="text-sm text-green-300/80 mb-6">
                  Your device is enrolled and compliant with corporate policy.
                </p>
                <Button
                  asChild
                  className="w-full bg-green-500 text-slate-900 hover:bg-green-400 font-bold"
                >
                  <Link to="/internal/workspace">Return to Workspace</Link>
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 p-4 rounded-xl border border-white/10 flex flex-col items-center justify-center text-center hover:bg-white/10 transition-colors cursor-pointer group">
                    <Laptop className="h-6 w-6 text-slate-400 group-hover:text-white mb-2 transition-colors" />
                    <span className="text-xs font-bold text-slate-400 group-hover:text-white">
                      macOS / Win
                    </span>
                  </div>
                  <div className="bg-white/5 p-4 rounded-xl border border-white/10 flex flex-col items-center justify-center text-center hover:bg-white/10 transition-colors cursor-pointer group">
                    <Smartphone className="h-6 w-6 text-slate-400 group-hover:text-white mb-2 transition-colors" />
                    <span className="text-xs font-bold text-slate-400 group-hover:text-white">
                      iOS / Android
                    </span>
                  </div>
                </div>

                <div className="bg-slate-900/50 p-4 rounded-xl border border-white/5">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">
                    Installation Steps
                  </h4>
                  <ol className="space-y-3 text-xs text-slate-300 list-decimal list-inside">
                    <li>Download the Cloudflare WARP client</li>
                    <li>
                      Enter organisation:{" "}
                      <span className="text-brand-gold font-mono">
                        severnweb
                      </span>
                    </li>
                    <li>Log in with your corporate identity</li>
                  </ol>
                </div>

                <Button
                  onClick={handleEnroll}
                  disabled={isEnrolling}
                  className="w-full h-14 bg-brand-gold text-brand-dark hover:bg-white font-bold text-lg rounded-xl"
                >
                  {isEnrolling ? (
                    <span className="flex items-center">
                      <span className="animate-spin mr-2">⟳</span> Installing...
                    </span>
                  ) : (
                    <span className="flex items-center">
                      <Download className="mr-2 h-5 w-5" /> Install & Connect
                    </span>
                  )}
                </Button>

                <p className="text-[10px] text-center text-slate-500">
                  By installing, you agree to the corporate acceptable use
                  policy.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </PageContainer>
  );
}
