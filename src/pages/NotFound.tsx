import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 text-white">
      <h1 className="mb-4 text-4xl font-bold text-emerald-500">404</h1>
      <p className="mb-8 text-zinc-400">Page not found</p>
      <Link
        to="/"
        className="rounded bg-emerald-600 px-4 py-2 font-medium text-white hover:bg-emerald-500 transition-colors"
      >
        Return Home
      </Link>
    </div>
  );
}
