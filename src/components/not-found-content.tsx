import Link from "next/link";

export function NotFoundContent() {
  return (
    <main
      style={{
        minHeight: "100svh",
        display: "grid",
        placeItems: "center",
        padding: "2.5rem 1.25rem",
        background: "var(--canvas)",
        color: "var(--ink)",
      }}
    >
      <div
        style={{
          maxWidth: "34rem",
          width: "100%",
          padding: "2.5rem",
          background: "var(--sheet)",
          border: "1px solid var(--rule-strong)",
          borderRadius: "var(--radius-md)",
          boxShadow: "var(--shadow-sheet)",
          display: "grid",
          gap: "1rem",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-mono-stack)",
            fontSize: "var(--text-xs)",
            color: "var(--cobalt)",
            fontWeight: 600,
          }}
        >
          404
        </p>
        <h1
          style={{
            fontFamily: "var(--font-display-stack)",
            fontSize: "2rem",
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
          }}
        >
          That route does not exist
        </h1>
        <p style={{ color: "var(--ink-secondary)" }}>
          Hivemind Portal publishes English (<code>/en</code>) and Vietnamese (
          <code>/vi</code>) views.
        </p>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.75rem",
            marginTop: "0.5rem",
          }}
        >
          <Link href="/en" className="btn btn-ink">
            Open English Portal
          </Link>
          <Link href="/vi" className="btn btn-outline">
            Mở trang Tiếng Việt
          </Link>
        </div>
      </div>
    </main>
  );
}
