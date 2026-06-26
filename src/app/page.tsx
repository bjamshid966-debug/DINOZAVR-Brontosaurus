import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import FieldNotes from "@/components/FieldNotes";
import Anatomy from "@/components/Anatomy";
import Naming from "@/components/Naming";
import Habitat from "@/components/Habitat";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <FieldNotes />
      <Anatomy />
      <Naming />
      <Habitat />
      <Gallery />
      <Footer />
    </main>
  );
}
