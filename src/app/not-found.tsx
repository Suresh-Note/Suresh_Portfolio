import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap block-section">
      <h1>404<span>.</span></h1>
      <p className="lead">This page doesn’t exist.</p>
      <Link href="/" className="btn primary">Back to home</Link>
    </main>
  );
}
