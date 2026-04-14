import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Truck, Weight, MapPin } from "lucide-react";

const fleetCategories = [
  {
    type: "Heavy Duty Trailers",
    capacity: "40+ Tons",
    usage: "Cross-border Cargo",
    image: "/images/fleet-trailers.png", // Will generate
  },
  {
    type: "Refrigerated Trucks",
    capacity: "25+ Tons",
    usage: "Cold Chain Logistics",
    image: "/images/fleet-reefers.png", // Will generate
  },
  {
    type: "Fuel Tankers",
    capacity: "45,000 Liters",
    usage: "Liquid Bulk Transport",
    image: "/images/fleet-tankers.png", // Placeholder/generate later
  }
];

export function FleetPreview() {
  return (
    <section className="py-24 px-6 bg-surface">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-16">
          <div className="text-center md:text-left">
            <h2 className="text-accent font-bold uppercase tracking-widest text-sm mb-4">Our Fleet</h2>
            <h3 className="text-4xl md:text-5xl font-heading font-black text-primary leading-tight">
              Ready for the Long Haul.
            </h3>
          </div>
          <Link href="/fleet">
            <Button variant="outline" size="lg">View Full Fleet</Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {fleetCategories.map((item, index) => (
            <div key={item.type} className="group bg-white rounded-3xl overflow-hidden border border-black/5 shadow-sm hover:shadow-2xl transition-all duration-500">
              <div className="aspect-[4/3] relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                {/* Placeholder image for now, will generate more later */}
                <div className="w-full h-full bg-zinc-200 flex items-center justify-center">
                  <Truck className="w-16 h-16 text-primary/20" />
                </div>
              </div>
              
              <div className="p-8 space-y-6">
                <div>
                  <h4 className="font-heading font-bold text-2xl text-primary">{item.type}</h4>
                  <p className="text-accent text-sm font-bold uppercase tracking-widest mt-1">{item.usage}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 pb-4 border-b border-black/5">
                  <div className="flex items-center gap-3">
                    <Weight className="w-5 h-5 text-primary/40" />
                    <div>
                      <p className="text-[10px] text-muted-foreground uppercase font-bold">Capacity</p>
                      <p className="text-sm font-bold text-primary">{item.capacity}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-primary/40" />
                    <div>
                      <p className="text-[10px] text-muted-foreground uppercase font-bold">Range</p>
                      <p className="text-sm font-bold text-primary">Regional/Intl</p>
                    </div>
                  </div>
                </div>

                <Link href="/contact" className="block">
                  <button className="w-full text-left font-bold text-primary group-hover:text-accent transition-colors flex items-center justify-between">
                    Inquire for this Fleet
                    <span className="bg-primary/5 p-2 rounded-full group-hover:bg-accent group-hover:text-white transition-all transform group-hover:translate-x-1">→</span>
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
