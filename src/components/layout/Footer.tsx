import Link from "next/link";
import { Truck, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-white py-12">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 text-2xl font-bold mb-4">
            <Truck className="w-8 h-8 text-accent" />
            Kulib Trading
          </div>
          <p className="text-gray-300 text-sm">
            Reliable transport &amp; logistics across Ethiopia and to Djibouti.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/services" className="hover:text-accent">Services</Link></li>
            <li><Link href="/fleet" className="hover:text-accent">Our Fleet</Link></li>
            <li><Link href="/about" className="hover:text-accent">About Us</Link></li>
            <li><Link href="/get-quote" className="hover:text-accent font-bold text-accent">Request a Quote</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Contact</h4>
          <div className="space-y-3 text-sm">
            <div className="flex gap-3">
              <Phone className="w-5 h-5 text-accent" />
              <span>+251 911 234 567</span>
            </div>
            <div className="flex gap-3">
              <Mail className="w-5 h-5 text-accent" />
              <span>info@kulibtrading.com</span>
            </div>
            <div className="flex gap-3">
              <MapPin className="w-5 h-5 text-accent" />
              <span>Addis Ababa, Ethiopia</span>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Service Area</h4>
          <p className="text-sm text-gray-300">
            Nationwide Ethiopia<br />
            Cross-border to Djibouti<br />
            <span className="text-accent font-medium">100+ Trucks • GPS Tracked</span>
          </p>
        </div>
      </div>

      <div className="text-center text-xs text-gray-400 mt-12 border-t border-gray-700 pt-6">
        © 2026 Kulib Trading. All rights reserved.
      </div>
    </footer>
  );
}
