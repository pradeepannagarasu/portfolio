import Link from "next/link";
import Navigation from "@/components/Navigation";

export default function NotFound() {
  return (
    <>
      <Navigation />
      <main id="content" className="wrap flex min-h-screen flex-col justify-center">
        <p className="kicker">404</p>
        <h1 className="display mt-4 text-5xl">Page not found</h1>
        <Link href="/" className="btn btn-primary mt-8 w-fit">
          Return home
        </Link>
      </main>
    </>
  );
}
