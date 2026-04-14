import { Navbar } from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { TransportForm } from "@/components/ui/TransportForm";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        {/* Header */}
        <div className="max-w-7xl mx-auto px-6 mb-16">
          <h1 className="text-5xl md:text-6xl font-heading font-black text-primary mb-6">
            Get in <span className="text-accent">Touch</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
            Ready to discuss your logistics needs? Reach out to our transport experts
            or visit our headquarters in Addis Ababa.
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left Side: Info */}
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-surface p-8 rounded-3xl border border-black/5 space-y-4">
                <Phone className="w-8 h-8 text-accent" />
                <h3 className="font-bold text-lg text-primary">Call Us</h3>
                <p className="text-muted-foreground">+251 911 123 456<br />+251 911 789 012</p>
              </div>
              <div className="bg-surface p-8 rounded-3xl border border-black/5 space-y-4">
                <Mail className="w-8 h-8 text-accent" />
                <h3 className="font-bold text-lg text-primary">Email Us</h3>
                <p className="text-muted-foreground text-sm">info@kulibtrading.com<br />quotes@kulibtrading.com</p>
              </div>
              <div className="bg-surface p-8 rounded-3xl border border-black/5 space-y-4 md:col-span-2">
                <MapPin className="w-8 h-8 text-accent" />
                <h3 className="font-bold text-lg text-primary">Headquarters</h3>
                <p className="text-muted-foreground">
                  Bole Subcity, Woreda 03, House No. 1234<br />
                  Addis Ababa, Ethiopia (Near Bole International Airport)
                </p>
              </div>
            </div>

            <div className="bg-primary p-10 rounded-3xl text-white space-y-6">
              <div className="flex items-center gap-4">
                <Clock className="text-accent" />
                <h3 className="text-xl font-bold">Operational Hours</h3>
              </div>
              <div className="space-y-3 text-white/70">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span>Monday - Friday</span>
                  <span className="text-white font-semibold">8:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span>Saturday</span>
                  <span className="text-white font-semibold">9:00 AM - 1:00 PM</span>
                </div>
                <div className="flex justify-between italic">
                  <span>24/7 Driver Support & GPS Monitoring Active Every Day</span>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-zinc-100 rounded-3xl aspect-video flex flex-col items-center justify-center text-muted-foreground border border-black/5">
              <MapPin className="w-12 h-12 mb-2 opacity-20" />
              <p className="font-semibold uppercase tracking-widest text-xs">Map Loading...</p>
              <p className="text-[10px] mt-1">Addis Ababa, Ethiopia</p>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="bg-white sticky top-32">
            <div className="mb-8">
              <h3 className="text-2xl font-heading font-black text-primary">Send a Quote Request</h3>
              <p className="text-muted-foreground mt-2">Our team typically responds within 30 minutes during business hours.</p>
            </div>
            <TransportForm />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
