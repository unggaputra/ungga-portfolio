
export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-color)] theme-section px-6 py-8 text-center theme-text">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-3">
        {/* Logo */}
        <p className="text-sm font-bold tracking-tight">
          UPTRANDRA<span className="text-orange-500">.</span>
        </p>

        {/* Copyright */}
        <p className="text-xs theme-muted">
          © 2026 Ungga Putra Mahendra.
        </p>

        {/* Tech Stack */}
        <p className="text-xs theme-muted">
          Dirancang dan dikembangkan dengan{" "}
          <span className="theme-secondary !font-semibold">Next.js</span>,{" "}
          <span className="theme-secondary !font-semibold">React</span>, dan{" "}
          <span className="theme-secondary !font-semibold">TypeScript</span>.
        </p>
      </div>
    </footer>
  );
}
