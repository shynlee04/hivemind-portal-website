import Link from "next/link";

export function NotFoundContent() {
  return (
    <main
      style={{
        minHeight: "100svh",
        display: "grid",
        placeItems: "center",
        padding: "2rem 1rem",
      }}
    >
      <div
        className="surface-panel"
        style={{
          maxWidth: "34rem",
          width: "100%",
          padding: "2rem",
          display: "grid",
          gap: "1rem",
        }}
      >
        <p className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          HTTP 404 · Route Not Found
        </p>
        <h1 style={{ fontSize: "1.75rem", lineHeight: 1.15 }}>
          Control plane route not found
        </h1>
        <p style={{ color: "var(--ink-muted)" }}>
          Supported portal locales are English (<code>/en</code>) and Vietnamese (
          <code>/vi</code>).
        </p>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.75rem",
            marginTop: "0.5rem",
          }}
        >
          <Link href="/en" className="btn btn-primary">
            Open English Portal (/en)
          </Link>
          <Link href="/vi" className="btn btn-secondary">
            Mở Trang Tiếng Việt (/vi)
          </Link>
        </div>
      </div>
    </main>
  );
}
