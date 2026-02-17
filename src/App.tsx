import { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Home } from "@/pages/Home";
import { Toaster } from "@/components/ui/sonner";
import { ErrorBoundary } from "@/components/error/ErrorBoundary";

import { SessionProvider } from "@/context/SessionContext";
import { ExperienceProvider } from "@/context/ExperienceContext";
import { ExperienceOverlay } from "@/components/common/ExperienceOverlay";
import { DebugPanel } from "@/components/education/DebugPanel";

import { RequireAuth } from "@/components/auth/RequireAuth";
import { NotFound } from "@/pages/NotFound";

// Lazy load non-critical pages
const About = lazy(() =>
  import("@/pages/About").then((m) => ({ default: m.About })),
);
const Portal = lazy(() =>
  import("@/pages/Portal").then((m) => ({ default: m.Portal })),
);
const Workspace = lazy(() =>
  import("@/pages/internal/Workspace").then((m) => ({ default: m.Workspace })),
);
const HRPortal = lazy(() =>
  import("@/pages/internal/HRPortal").then((m) => ({ default: m.HRPortal })),
);
const PolicyViewer = lazy(() =>
  import("@/pages/internal/PolicyViewer").then((m) => ({
    default: m.PolicyViewer,
  })),
);
const AuraDashboard = lazy(() =>
  import("@/pages/internal/AuraDashboard").then((m) => ({
    default: m.AuraDashboard,
  })),
);
const Architecture = lazy(() =>
  import("@/pages/internal/Architecture").then((m) => ({
    default: m.Architecture,
  })),
);
const ROI = lazy(() =>
  import("@/pages/internal/ROI").then((m) => ({ default: m.ROI })),
);
const SetupGuide = lazy(() =>
  import("@/pages/internal/SetupGuide").then((m) => ({
    default: m.SetupGuide,
  })),
);
const ZeroTrustComparison = lazy(() =>
  import("@/pages/internal/ZeroTrustComparison").then((m) => ({
    default: m.ZeroTrustComparison,
  })),
);
const PolicyHub = lazy(() =>
  import("@/pages/internal/PolicyHub").then((m) => ({ default: m.PolicyHub })),
);
const Compare = lazy(() =>
  import("@/pages/Compare").then((m) => ({ default: m.Compare })),
);
const Enroll = lazy(() =>
  import("@/pages/Enroll").then((m) => ({ default: m.Enroll })),
);

function App() {
  const isAppDomain = window.location.hostname.startsWith("app.");

  return (
    <ErrorBoundary>
      <SessionProvider>
        <ExperienceProvider>
          <Router>
            <ExperienceOverlay />
            <DebugPanel />
            <Suspense
              fallback={
                <div className="min-h-screen bg-brand-dark flex items-center justify-center text-white/50 font-serif italic animate-pulse">
                  Vera Financial
                </div>
              }
            >
              <Routes>
                {/* 
                  Enhanced Routing Logic: 
                  - On 'app.*' domains: The root path "/" should load the Internal Portal (dashboard).
                  - On public domains: The root path "/" loads the Marketing Home.
                */}
                <Route path="/" element={isAppDomain ? <Portal /> : <Home />} />
                <Route path="/about" element={<About />} />

                {/* Protected Internal Routes */}
                <Route
                  path="/internal/*"
                  element={
                    <RequireAuth>
                      <Routes>
                        <Route path="/" element={<Portal />} />
                        <Route path="workspace" element={<Workspace />} />
                        <Route path="hr" element={<HRPortal />} />
                        <Route
                          path="policy/:policyId"
                          element={<PolicyViewer />}
                        />
                        <Route path="aura" element={<AuraDashboard />} />
                        <Route path="architecture" element={<Architecture />} />
                        <Route path="roi" element={<ROI />} />
                        <Route path="setup-guide" element={<SetupGuide />} />
                        <Route
                          path="zt-comparison"
                          element={<ZeroTrustComparison />}
                        />
                        <Route path="policies" element={<PolicyHub />} />
                      </Routes>
                    </RequireAuth>
                  }
                />

                <Route path="/compare" element={<Compare />} />
                <Route path="/enroll" element={<Enroll />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
            <Toaster />
          </Router>
        </ExperienceProvider>
      </SessionProvider>
    </ErrorBoundary>
  );
}

export default App;
