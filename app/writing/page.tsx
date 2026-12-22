import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WritingJournal from "@/components/WritingJournal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Engineering notes, technical explorations and lessons from building real-world software by Pradeepan Nagarasu.",
  alternates: {
    canonical: `${site.url}/writing/`,
  },
};

export default function WritingPage() {
  return (
    <>
      <Navigation />
      <main id="content" className="pt-28">
        <section className="wrap section">
          <WritingJournal headingLevel="h1" />
        </section>
      </main>
      <Footer />
    </>
  );
}
