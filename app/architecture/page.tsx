import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function ArchitecturePage() {
  return (
    <>
      <Navigation />
      <main id="content" className="min-h-screen pt-28">
        <div className="wrap section">
          <p className="kicker">Moved</p>
          <h1 className="display mt-4 text-5xl">Writing</h1>
          <p className="lede mt-4 max-w-2xl">
            Engineering notes, technical explorations and lessons from building real-world software.
          </p>
          <Link href="/writing" className="btn btn-primary mt-8 inline-flex">
            Open writing
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
