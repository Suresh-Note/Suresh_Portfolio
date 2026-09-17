import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <h1 className="font-display gradient-text text-7xl font-bold">404</h1>
      <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
        This page doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-linear-to-r from-blue-500 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/25 transition-transform hover:scale-105"
      >
        Back to Home
      </Link>
    </section>
  );
}
