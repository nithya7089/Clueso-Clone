"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f7fa",
        gap: 12,
      }}
    >
      <h1 style={{ fontSize: 28, fontWeight: 600 }}>
        Clueso Clone
      </h1>

      <p style={{ color: "#555" }}>
        Feedback collection and insights platform
      </p>

      <div style={{ marginTop: 20, display: "flex", gap: 16 }}>
        <Link href="/login">Login</Link>
        <Link href="/signup">Signup</Link>
      </div>
    </main>
  );
}
