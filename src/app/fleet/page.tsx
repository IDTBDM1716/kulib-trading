import { Navbar } from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Truck, Scale, Fuel, ShieldCheck, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

const fleetDetails = [
  {
    category: "Long-Haul Tractor Trailers",
    count: "65 Units",
    specs: ["40+ Tons Payload", "GPS Tracking", "Euro 5/6 Standards", "Air Suspension"],
    bestFor: "International Transit & Heavy Cargo",
    details: "Our backbone fleet for the Addis-Djibouti corridor. Reliable power for mountainous terrains."
  },
  {
    category: "Refrigerated / Reefer Trucks",
    count: "15 Units",
    specs: ["-25°C to +20°C Range", "Temperature Logging", "Backup Generators", "Hygiene Certified"],
    bestFor: "Perishables & Pharmaceuticals",
    details: "Equipped with state-of-the-art Carrier cooling units to maintain product integrity."
  },
  {
    category: "Medium Duty Trucks",
    count: "20 Units",
    specs: ["15-25 Tons Capacity", "Tail Lift Available", "Fast Urban Entry", "Agile Maneuvering"],
    bestFor: "Local Distribution & Last-Mile",
    details: "Ideal for industrial park deliveries and city-to-city transport across Ethiopia."
  },
  {
    category: "Liquid Fuel Tankers",
    count: "10 Units",
    specs: ["45,800 Liters", "Safety Valves", "Leak Detection", "Dangerous Goods Certified"],
    bestFor: "Petroleum & Chemical Logistics",
    details: "Specialized tankers for bulk liquid movement with strict safety protocols."
  }
];

export default function FleetPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-32 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-24 max-w-3xl mx-auto space-y-6">
            <h1 className="text-5xl md:text-6xl font-heading font-black text-primary">
              Our <span className="text-accent">Fleet</span> Capabilties
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              We maintain a modern, meticulously serviced fleet of 100+ vehicles 
              designed to handle a wide range of logistics challenges.
            </p>
          </div>

          {/* Fleet Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
            {fleetDetails.map((item) => (
              <div key={item.category} className="bg-surface rounded-3xl p-10 flex flex-col justify-between border border-black/5 hover:border-accent/30 transition-colors">
                <div className="space-y-6">
                  <div className="flex justify-between items-start">
                    <div className="bg-primary/5 p-4 rounded-2xl">
                      <Truck className="w-8 h-8 text-primary" />
                    </div>
                    <span className="bg-accent/10 px-4 py-1.5 rounded-full text-accent font-bold text-sm">
                      {item.count}
                    </span>
                  </div>
                  <div>
                    <h2 className="text-3xl font-heading font-bold text-primary mb-2">{item.category}</h2>
                    <p className="text-accent font-bold text-xs uppercase tracking-widest">{item.bestFor}</p>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{item.details}</p>
                  <ul className="grid grid-cols-2 gap-4 pt-6">
                    {item.specs.map(spec => (
                      <li key={spec} className="flex items-center gap-2 text-sm font-semibold text-primary/80">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Maintenance Section */}
          <section className="bg-primary rounded-3xl p-12 lg:p-20 text-white text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
              <Truck size={400} className="-rotate-12 translate-x-1/2" />
            </div>
            <div className="relative z-10 space-y-8 max-w-3xl mx-auto">
              <h2 className="text-4xl font-heading font-bold italic">Reliability through Rigorous Maintenance</h2>
              <p className="text-white/70 text-lg leading-relaxed">
                Every vehicle in the Kulib Trading fleet undergoes weekly safety inspections and 
                scheduled preventative maintenance at our dedicated workshop facilities. We ensure 
                zero breakdowns so your business stays in motion.
              </p>
              <div className="flex flex-wrap justify-center gap-8 pt-6">
                 <div className="flex items-center gap-2"><Scale className="text-accent" /> Overloaded Proof</div>
                 <div className="flex items-center gap-2"><Fuel className="text-accent" /> Fuel Optimized</div>
                 <div className="flex items-center gap-2"><ShieldCheck className="text-accent" /> Fully Insured</div>
                 <div className="flex items-center gap-2"><MapPin className="text-accent" /> 24/7 Tracking</div>
              </div>
            </div>
          </section>

          {/* CTA */}
          <div className="mt-24 text-center">
            <h3 className="text-2xl font-bold text-primary mb-6">Need a Specific Fleet Capacity?</h3>
            <Link href="/contact">
              <Button variant="accent" size="lg">Discuss with our Experts</Button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
