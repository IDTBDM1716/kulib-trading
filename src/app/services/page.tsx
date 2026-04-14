import { Navbar } from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { Search, CheckCircle2 } from "lucide-react";

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        {/* Header Section */}
        <section className="px-6 mb-16">
          <div className="max-w-7xl mx-auto border-b border-black/5 pb-12">
            <h1 className="text-5xl md:text-6xl font-heading font-black text-primary mb-6">
              Our Professional <br /><span className="text-accent">Logistics Services</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
              We provide end-to-end transport solutions across the Horn of Africa. 
              Our service portfolio is designed to meet the complex demands of modern supply chains.
            </p>
          </div>
        </section>

        {/* Reusing Services Overview */}
        <ServicesOverview />

        {/* Detailed Breakdown Section */}
        <section className="py-24 px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div className="space-y-8">
                <h2 className="text-3xl font-heading font-bold text-primary">Cross-Border Excellence</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our core competency lies in the Ethiopia-Djibouti corridor. We handle all 
                  documentation, customs processing, and transit requirements to ensure 
                  your goods reach the port or inland destinations without delay.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    "Customs Clearance Assistance",
                    "Transit Documentation",
                    "Port Handling Services",
                    "Real-time Tracking",
                    "Insurance Coverage",
                    "Warehousing Liaison"
                  ].map((item) => (
                    <div key={item} className="flex gap-3 items-center">
                      <CheckCircle2 className="w-5 h-5 text-accent" />
                      <span className="font-semibold text-primary/80">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-surface rounded-3xl p-12 overflow-hidden relative">
                <div className="absolute inset-0 bg-primary opacity-[0.03]" />
                <blockquote className="relative z-10 text-2xl font-medium italic text-primary/80 leading-relaxed">
                  "Efficiency is not just about speed; it's about the security and reliability of 
                  every single load. We treat your cargo like our own."
                </blockquote>
                <div className="mt-8 flex items-center gap-4 relative z-10">
                  <div className="w-12 h-12 rounded-full bg-accent" />
                  <div>
                    <p className="font-bold text-primary">Operations Director</p>
                    <p className="text-sm text-muted-foreground italic">Kulib Trading</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
