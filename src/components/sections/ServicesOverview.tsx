import React from "react";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { 
  Truck, 
  Globe, 
  Package, 
  ShieldCheck, 
  Zap, 
  ThermometerSnowflake 
} from "lucide-react";

const services = [
  {
    title: "International Transport",
    description: "Daily scheduled departures between Addis Ababa and the Port of Djibouti with professional logistics management.",
    icon: Globe,
  },
  {
    title: "Local Logistics",
    description: "Comprehensive transport solutions across Ethiopia, covering all major regions and industrial parks.",
    icon: Truck,
  },
  {
    title: "Cold Chain Solutions",
    description: "Temperature-controlled transport for perishables, pharmaceuticals, and sensitive cargo using refrigerated trucks.",
    icon: ThermometerSnowflake,
  },
  {
    title: "Cargo Handling",
    description: "Specialized equipment and crews for heavy cargo, machinery, and containerized transport.",
    icon: Package,
  },
  {
    title: "Express Delivery",
    description: "Time-critical delivery services for high-priority goods with real-time GPS tracking for customers.",
    icon: Zap,
  },
  {
    title: "Secured Transport",
    description: "Enhanced security protocols and GPS geofencing for high-value cargo moving across border points.",
    icon: ShieldCheck,
  },
];

export function ServicesOverview() {
  return (
    <section className="py-24 px-6 bg-surface">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-accent font-bold uppercase tracking-widest text-sm mb-4">Our Services</h2>
            <h3 className="text-4xl md:text-5xl font-heading font-black text-primary leading-tight">
              Integrated Logistics Solutions <br /> for Every Requirement.
            </h3>
          </div>
          <p className="text-muted-foreground max-w-sm mb-2">
            From cross-border heavy hauling to sensitive cold chain management, we have the fleet and expertise to move your business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              {...service}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
