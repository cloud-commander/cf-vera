import { Navigate, useLocation } from "react-router-dom";
import { useSession } from "@/context/SessionContext";

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useSession();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-zinc-950 text-emerald-500">
        <div className="animate-pulse">Verifying Access...</div>
      </div>
    );
  }

  if (!user) {
    // Redirect to the home page, but save the current location they were trying to go to
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  return children;
}
