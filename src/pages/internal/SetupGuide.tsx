import { motion } from "framer-motion";
import {
  Shield,
  Download,
  Globe,
  Monitor,
  Smartphone,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  Laptop,
} from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SEO } from "@/components/common/SEO";

const PLATFORMS = [
  {
    id: "macos",
    name: "macOS",
    icon: <Laptop className="h-4 w-4" />,
    downloadUrl: "https://1.1.1.1/Cloudflare_WARP.zip",
    steps: [
      "Open the zip file and run the installer.",
      "Click the WARP icon (cloud) in your menu bar.",
      "Go to Preferences > Account.",
      "Click 'Login to Cloudflare Zero Trust'.",
      "Organisation: 'severnweb'",
    ],
  },
  {
    id: "windows",
    name: "Windows",
    icon: <Monitor className="h-4 w-4" />,
    downloadUrl: "https://1.1.1.1/Cloudflare_WARP_Release-x64.msi",
    steps: [
      "Run the .msi installer and follow instructions.",
      "Find the WARP icon in your system tray.",
      "Right-click > Settings > Account.",
      "Click 'Login to Cloudflare Zero Trust'.",
      "Organisation: 'severnweb'",
    ],
  },
  {
    id: "ios",
    name: "iOS",
    icon: <Smartphone className="h-4 w-4" />,
    downloadUrl:
      "https://apps.apple.com/app/1-1-1-1-faster-internet/id1319724029",
    steps: [
      "Download '1.1.1.1' from the App Store.",
      "Open App > Menu > Advanced.",
      "Select 'Connection Options' > 'Cloudflare Zero Trust'.",
      "Toggle 'Enable' and enter: 'severnweb'.",
      "Complete the SSO login in Safari.",
    ],
  },
  {
    id: "android",
    name: "Android",
    icon: <Smartphone className="h-4 w-4" />,
    downloadUrl:
      "https://play.google.com/store/apps/details?id=com.cloudflare.onedotonedotonedotone",
    steps: [
      "Download '1.1.1.1' from the Play Store.",
      "Open App > Menu > Settings.",
      "Select 'Cloudflare Zero Trust' toggle.",
      "Enter organisation: 'severnweb'.",
      "Log in with your corporate credentials.",
    ],
  },
];

const CONNECTION_STEPS = [
  {
    phase: "Step 1",
    title: "Download WARP",
    description:
      "Select your platform below to download the official Cloudflare WARP client.",
    icon: <Download className="h-6 w-6" />,
    customContent: (
      <Tabs defaultValue="macos" className="w-full mt-6">
        <TabsList className="grid grid-cols-2 md:grid-cols-4 bg-slate-100 p-1 rounded-xl">
          {PLATFORMS.map((p) => (
            <TabsTrigger
              key={p.id}
              value={p.id}
              className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm"
            >
              <span className="flex items-center space-x-2">
                {p.icon}
                <span className="text-xs font-bold">{p.name}</span>
              </span>
            </TabsTrigger>
          ))}
        </TabsList>
        {PLATFORMS.map((p) => (
          <TabsContent
            key={p.id}
            value={p.id}
            className="mt-4 animate-in fade-in-50 duration-300"
          >
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-bold text-brand-dark flex items-center">
                  {p.icon} <span className="ml-2">Quick Install: {p.name}</span>
                </h4>
                <Button
                  asChild
                  size="sm"
                  className="bg-brand-gold text-brand-dark hover:bg-black hover:text-white rounded-lg"
                >
                  <a
                    href={p.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Download Client <ExternalLink className="ml-2 h-3 w-3" />
                  </a>
                </Button>
              </div>
              <ul className="space-y-2">
                {p.steps.map((step, i) => (
                  <li
                    key={i}
                    className="flex items-start space-x-2 text-xs text-slate-600"
                  >
                    <span className="h-4 w-4 rounded-full bg-brand-dark text-brand-gold flex items-center justify-center shrink-0 font-bold text-[10px]">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    ),
  },
  {
    phase: "Step 2",
    title: "Configure & Secure",
    description:
      "Launch the WARP client and connect to the Vera Financial Group secure gateway.",
    icon: <Shield className="h-6 w-6" />,
    items: [
      "Open client settings/preferences",
      "Enter organisation: 'severnweb'",
      "Enable 'Zero Trust' or 'Gateway' mode",
    ],
  },
  {
    phase: "Step 3",
    title: "Establish Identity",
    description:
      "Sign in using your corporate identity to establish your secure session.",
    icon: <Globe className="h-6 w-6" />,
    items: [
      "Complete the SSO/MFA process",
      "Verify connection status in-app",
      "WARP icon will indicate 'Zero Trust' mode",
    ],
  },
];

export function SetupGuide() {
  return (
    <PageContainer>
      <SEO
        title="Setup Guide"
        description="Step-by-step guide to installing the Cloudflare WARP client and connecting to the secure network."
        noindex={true}
      />
      <div className="min-h-screen bg-slate-50 pt-24 pb-20">
        <div className="container max-w-4xl">
          <div className="mb-12">
            <div className="flex items-center space-x-2 mb-2">
              <Shield className="h-5 w-5 text-brand-gold" />
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                Network Onboarding
              </span>
            </div>
            <h1 className="text-4xl font-serif font-bold text-brand-dark mb-4">
              Connect to Severn Web
            </h1>
            <p className="text-slate-500 max-w-2xl text-lg leading-relaxed">
              Use the Cloudflare WARP client to establish an encrypted,
              identity-aware connection to our internal resources.
            </p>
          </div>

          <div className="relative">
            {/* Background Line */}
            <div className="absolute left-8 top-8 bottom-8 w-px bg-slate-200 hidden md:block"></div>

            <div className="space-y-8">
              {CONNECTION_STEPS.map((step, index) => (
                <motion.div
                  key={step.phase}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative md:pl-20"
                >
                  {/* Step Marker */}
                  <div className="absolute left-0 top-0 h-16 w-16 rounded-2xl flex items-center justify-center border-4 border-slate-50 z-10 bg-brand-dark text-brand-gold hidden md:flex">
                    {step.icon}
                  </div>

                  {/* Content Card */}
                  <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 group hover:shadow-md transition-all">
                    <div className="flex flex-col md:flex-row justify-between gap-4 mb-4">
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-widest mb-1 text-brand-gold">
                          {step.phase}
                        </div>
                        <h2 className="text-2xl font-serif font-bold text-brand-dark">
                          {step.title}
                        </h2>
                      </div>
                    </div>

                    <p className="text-slate-500 mb-6 leading-relaxed">
                      {step.description}
                    </p>

                    {step.customContent && step.customContent}

                    {step.items && (
                      <div className="grid grid-cols-1 gap-3">
                        {step.items.map((item, i) => (
                          <div
                            key={i}
                            className="flex items-center space-x-3 p-3 bg-slate-50 rounded-xl group/item hover:bg-slate-100 transition-colors"
                          >
                            <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                            <span className="text-sm font-medium text-slate-600">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Verification Callout */}
          <div className="mt-16 p-8 bg-brand-dark rounded-3xl text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Shield className="h-24 w-24 text-brand-gold" />
            </div>
            <h3 className="text-2xl font-serif font-bold mb-4 relative z-10">
              Verification
            </h3>
            <p className="text-slate-400 mb-6 relative z-10 max-w-xl text-sm italic">
              "Once connected, visit any internal Severn Web resource (e.g., our
              staging environment). If correctly configured, your session will
              be transparently authenticated via your corporate identity."
            </p>
            <button className="bg-brand-gold text-brand-dark px-6 py-2 rounded-xl font-bold text-sm hover:bg-white transition-all flex items-center relative z-10">
              Verify Connection Status <ArrowRight className="ml-2 h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
