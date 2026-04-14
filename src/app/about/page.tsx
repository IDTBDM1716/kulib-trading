import { Navbar } from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Truck, Users, ShieldCheck, History, Target, Eye } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        {/* Story Section */}
        <section className="px-6 mb-24">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h1 className="text-5xl md:text-6xl font-heading font-black text-primary">
                A Legacy of <br /><span className="text-accent">Integrity & Speed</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Founded over a decade ago, Kulib Trading began with a single vision: to bridge the 
                infrastructure gap between Ethiopia's rising industries and global markets through 
                unwavering logistical reliability.
              </p>
              <div className="space-y-6">
                 <div className="flex gap-4">
                    <div className="bg-primary/5 p-3 rounded-xl h-fit">
                      <History className="text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-primary">10+ Years of Operations</h3>
                      <p className="text-muted-foreground">Evolving from a local distributor to a major cross-border player.</p>
                    </div>
                 </div>
                 <div className="flex gap-4">
                    <div className="bg-primary/5 p-3 rounded-xl h-fit">
                      <Truck className="text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-primary">Fleet of 100+ Commercial Vehicles</h3>
                      <p className="text-muted-foreground">Meticulously maintained to ensure zero downtime for clients.</p>
                    </div>
                 </div>
                 <div className="flex gap-4">
                    <div className="bg-primary/5 p-3 rounded-xl h-fit">
                      <Users className="text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-primary">Professional Driver Networks</h3>
                      <p className="text-muted-foreground">Certified experts in long-haul transit and cargo safety.</p>
                    </div>
                 </div>
              </div>
            </div>
            <div className="bg-surface rounded-3xl aspect-square flex items-center justify-center p-12 border border-black/5 relative overflow-hidden">
               <div className="absolute inset-0 bg-primary opacity-[0.02] transform rotate-12 scale-150" />
               <div className="text-center space-y-6 relative z-10">
                  <div className="text-accent font-black text-8xl">101</div>
                  <div className="text-primary font-heading font-black text-2xl uppercase tracking-widest">Active Trucks Today</div>
               </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-24 px-6 bg-primary text-white">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white/5 p-12 rounded-3xl border border-white/10 space-y-6">
              <Target className="w-12 h-12 text-accent" />
              <h2 className="text-3xl font-heading font-bold italic">Our Mission</h2>
              <p className="text-white/70 text-lg leading-relaxed">
                To provide safe, efficient, and cost-effective logistics solutions that empower 
                Ethiopian businesses to compete globally through seamless connectivity to international 
                port corridors.
              </p>
            </div>
            <div className="bg-white/5 p-12 rounded-3xl border border-white/10 space-y-6">
              <Eye className="w-12 h-12 text-accent" />
              <h2 className="text-3xl font-heading font-bold italic">Our Vision</h2>
              <p className="text-white/70 text-lg leading-relaxed">
                To be the most trust-focused logistics enterprise in East Africa, recognized for 
                technical innovation, operational excellence, and humanitarian commitment to the 
                communities we serve.
              </p>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-24 px-6 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto">
             <div className="text-center mb-16">
                <h2 className="text-primary font-heading font-black text-4xl">Our Core Values</h2>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { title: "Reliability", desc: "No excuses, just results. We deliver on time, every time.", icon: ShieldCheck },
                  { title: "Efficiency", desc: "Optimizing routes and fuel to provide the best value to our clients.", icon: Target },
                  { title: "Integrity", desc: "Transparent pricing and ethical operations at every border crossing.", icon: History }
                ].map((val) => (
                  <div key={val.title} className="p-10 bg-surface rounded-2xl text-center space-y-4">
                    <val.icon className="w-10 h-10 text-accent mx-auto" />
                    <h4 className="text-2xl font-bold text-primary">{val.title}</h4>
                    <p className="text-muted-foreground">{val.desc}</p>
                  </div>
                ))}
             </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
