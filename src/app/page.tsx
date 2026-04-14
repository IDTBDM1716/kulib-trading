import { Navbar } from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { FleetPreview } from "@/components/sections/FleetPreview";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <ServicesOverview />
        <WhyChooseUs />
        <FleetPreview />
        
        {/* Simple Testimonials Section (Future expansion) */}
        <section className="py-24 px-6 bg-primary text-white text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <h3 className="text-accent font-bold uppercase tracking-widest text-sm">Testimonials</h3>
            <p className="text-3xl md:text-4xl font-heading font-medium italic leading-relaxed">
              "Kulib Trading has been our primary logistics partner for 3 years. Their cross-border speed to Djibouti is unmatched."
            </p>
            <div>
              <p className="font-bold text-lg">Abebe Kebede</p>
              <p className="text-white/60 text-sm">Logistics Manager, Nile Industrial Group</p>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 px-6 bg-white text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-4xl md:text-5xl font-heading font-black text-primary">
              Ready to Move Your Cargo?
            </h2>
            <p className="text-muted-foreground text-lg">
              Contact us today for a professional logistics consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact">
                <button className="bg-accent text-white px-8 py-4 rounded-full font-bold hover:bg-accent/90 transition-all">
                  Request a Quote
                </button>
              </a>
              <a href="/services">
                <button className="border-2 border-primary text-primary px-8 py-4 rounded-full font-bold hover:bg-primary hover:text-white transition-all">
                  Explore Services
                </button>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
