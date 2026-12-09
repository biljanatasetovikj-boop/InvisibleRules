import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Book a free 30-minute call — Invisible Rules",
  description:
    "A free 30-minute conversation about where things feel harder than they should at work. Pick a time that suits you.",
};

// A page of its own so a shared link opens straight on the booking calendar,
// with no scrolling involved.
export default function BookPage() {
  return (
    <>
      <Nav />
      <main>
        <Contact standalone />
      </main>
      <Footer />
    </>
  );
}
