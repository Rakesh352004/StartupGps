import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import AIDemo from "@/components/AIDemo";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="tech-background min-h-screen">
      <Header />
      <Hero />
      <Features />
      <AIDemo />
      <Newsletter />
      <Footer />
    </div>
  );
}
