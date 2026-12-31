import { ExploreSection } from "@/components/ExploreSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Introduction } from "@/components/Introduction";

export default function HomePage() {
  return (
    <div className="site">
      <Header />

      <main id="main-content" className="site__main">
        <Introduction />
        <ExploreSection />
      </main>

      <Footer />
    </div>
  );
}
