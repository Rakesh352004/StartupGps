import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import AIDemo from "@/components/AIDemo";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import TechBackground from "@/components/TechBackground";

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <TechBackground />
      <div className="relative z-10">
        <Sidebar />
        <div className="lg:ml-64">
          <Header />
          <Hero />
          <Features />
          <AIDemo />
          <Newsletter />
          <Footer />
        </div>
      </div>
    </div>
  );
}
