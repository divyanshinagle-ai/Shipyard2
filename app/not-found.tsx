import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container">
      <div className="notfound">
        <h1 className="notfound-title">
          Product Not Found
        </h1>

        <p className="notfound-sub">
          Sorry, we could not find that product.
        </p>

        <Link href="/" className="back-link">
          ← Back to catalog
        </Link>
      </div>
    </main>
  );
}