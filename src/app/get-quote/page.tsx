import { Navbar } from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { TransportForm } from "@/components/ui/TransportForm";
import { ShieldCheck, Clock, MapPin, Truck } from "lucide-react";

export default function GetQuotePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        {/* Header Section */}
        <section className="px-6 mb-16">
          <div className="max-w-7xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-heading font-black text-primary">
              Request a <span className="text-accent">Transport Quote</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Tell us about your cargo and its destination. Our logistics experts will provide 
              a detailed estimate and tailored plan within 30 minutes.
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Form Side */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-black/5">
            <div className="bg-primary p-6 text-white text-center">
              <p className="font-bold text-sm uppercase tracking-widest">Inquiry Form</p>
            </div>
            <div className="p-8">
              <TransportForm />
            </div>
          </div>

          {/* Info Side */}
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-heading font-bold text-primary mb-6">Our Commitment to You</h2>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="bg-accent/10 p-4 rounded-2xl h-fit">
                    <Clock className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-primary">Fast Processing</h3>
                    <p className="text-muted-foreground">We understand the urgency of logistics. Every request is reviewed and responded to by a real human agent in under 30 minutes.</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="bg-accent/10 p-4 rounded-2xl h-fit">
                    <ShieldCheck className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-primary">Accurate Estimates</h3>
                    <p className="text-muted-foreground">No hidden fees. Our quotes include all transit dues, handling costs, and insurance options upfront.</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="bg-accent/10 p-4 rounded-2xl h-fit">
                    <MapPin className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-primary">Regional Expertise</h3>
                    <p className="font-semibold text-primary/80 mb-2">Ethiopia & Djibouti Gateway</p>
                    <p className="text-muted-foreground">Leverage our deep knowledge of cross-border transit protocols to ensure your cargo moves through the corridor without friction.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-surface rounded-3xl p-10 border border-black/5 flex items-center gap-6">
              <div className="bg-primary p-4 rounded-2xl">
                <Truck className="w-10 h-10 text-white" />
              </div>
              <div>
                <p className="text-sm font-bold text-primary uppercase tracking-widest">Fleet Ready</p>
                <p className="text-2xl font-black text-primary">100+ Professional Trucks</p>
                <p className="text-muted-foreground text-sm">Maintained daily for zero-breakdown reliability.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
