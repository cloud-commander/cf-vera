import { Component, type ErrorInfo, type ReactNode } from "react";
import { logger } from "@/lib/logger";
import { Button } from "@/components/ui/button";
import { ShieldAlert, RefreshCcw } from "lucide-react";

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

/**
 * Branded Error Boundary for institutional-grade reliability.
 *
 * WHY:
 * - Prevents the entire white-screen-of-death by isolating crashes.
 * - Provides a dignified "Content Unavailable" state consistent with the VFG brand.
 */
export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("ErrorBoundary caught an error:", error);
    logger.error("Uncaught error in component tree", {
      component: "ErrorBoundary",
      error: error.message,
      stack: errorInfo.componentStack,
    });
  }

  private handleReset = () => {
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-brand-dark flex items-center justify-center p-6 text-white text-center">
          <div className="max-w-md p-12 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-noise opacity-10 pointer-events-none" />

            <div className="relative z-10">
              <div className="mb-6 mx-auto w-16 h-16 bg-brand-gold/10 rounded-full flex items-center justify-center border border-brand-gold/20">
                <ShieldAlert className="h-8 w-8 text-brand-gold" />
              </div>

              <h2 className="text-3xl font-serif font-bold mb-4">
                Service{" "}
                <span className="text-brand-gold italic">Interruption</span>
              </h2>

              <p className="text-slate-400 mb-8 leading-relaxed">
                Vera Financial Group is currently experiencing a technical
                anomaly in this terminal. Our engineering advisors have been
                notified.
              </p>

              <div className="flex flex-col gap-3">
                <Button
                  onClick={this.handleReset}
                  className="bg-brand-gold text-brand-dark hover:bg-brand-gold/90 font-bold h-12 rounded-full w-full"
                >
                  <RefreshCcw className="mr-2 h-4 w-4" /> Restart Terminal
                </Button>

                <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-4">
                  Reference: {this.state.error?.name || "Standard Exception"}
                </p>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
