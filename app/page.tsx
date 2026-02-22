import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { SimpleWay } from "@/components/sections/SimpleWay";
import { WhyDifferent } from "@/components/sections/WhyDifferent";
import { EarnBonuses } from "@/components/sections/EarnBonuses";
import { DownloadApp } from "@/components/sections/DownloadApp";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-[var(--foreground)]">
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <SimpleWay />
        <WhyDifferent />
        <EarnBonuses />
        <DownloadApp />
      </main>
      <Footer />
    </div>
  );
}
