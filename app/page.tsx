import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { DomainBreakdown } from "@/components/domain-breakdown";
import { ValueProposition } from "@/components/value-proposition";
import { UseCases } from "@/components/use-cases";
import { InvestmentAngle } from "@/components/investment-angle";
import { Acquisition } from "@/components/acquisition";
import { Testimonials } from "@/components/testimonials";
import { FinalCta } from "@/components/final-cta";
import { Footer } from "@/components/footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";

export default function Home() {
  return (
    <div className="page-gradient flex min-h-full flex-col">
      <Navbar />
      <main>
        <Hero />
        <DomainBreakdown />
        <ValueProposition />
        <UseCases />
        <InvestmentAngle />
        <Acquisition />
        <Testimonials />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
