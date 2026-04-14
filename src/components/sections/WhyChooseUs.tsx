"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useAnimation } from "framer-motion";
import { CheckCircle2, Trophy, Users, Star } from "lucide-react";

interface StatProps {
  value: number;
  suffix?: string;
  label: string;
}

function Stat({ value, suffix = "", label }: StatProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-5xl font-black text-primary mb-2">
        {count}{suffix}
      </div>
      <div className="text-muted-foreground font-semibold text-sm uppercase tracking-widest">
        {label}
      </div>
    </div>
  );
}

export function WhyChooseUs() {
  return (
    <section className="py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side: Text and Features */}
          <div className="space-y-8">
            <div>
              <h2 className="text-accent font-bold uppercase tracking-widest text-sm mb-4">Why Choose Us</h2>
              <h3 className="text-4xl md:text-5xl font-heading font-black text-primary leading-tight">
                Decades of Excellence <br /> in Logistics.
              </h3>
              <p className="text-muted-foreground mt-6 text-lg leading-relaxed">
                Kulib Trading has built a reputation for reliability through consistent 
                performance and a customer-first approach to logistics.
              </p>
            </div>

            <div className="space-y-4">
              {[
                "Modernized fleet with 24/7 GPS tracking.",
                "Professional drivers with cross-border clearance expertise.",
                "Customizable solutions for heavy and sensitive cargo.",
                "Commitment to on-time delivery and cargo safety."
              ].map((text) => (
                <div key={text} className="flex gap-4 items-start">
                  <div className="bg-green-500/10 p-1 rounded-full mt-1">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                  </div>
                  <span className="text-primary font-medium">{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Stats Grid */}
          <div className="bg-surface rounded-3xl p-12 grid grid-cols-2 gap-x-8 gap-y-16 relative">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Trophy size={200} />
            </div>
            
            <Stat value={100} suffix="+" label="Trucks" />
            <Stat value={10} suffix="+" label="Years Experience" />
            <Stat value={5000} suffix="+" label="Deliveries" />
            <Stat value={24} suffix="/7" label="Active Support" />
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-24 pt-12 border-t border-black/5 flex flex-wrap justify-center gap-12 grayscale opacity-50">
          <div className="flex items-center gap-2 font-black text-2xl tracking-tighter">
            <Star className="text-primary fill-primary" /> TRUSTED
          </div>
          <div className="flex items-center gap-2 font-black text-2xl tracking-tighter italic">
            <Trophy className="text-primary" /> ISO-9001
          </div>
          <div className="flex items-center gap-2 font-black text-2xl tracking-tighter uppercase">
             Logistics-PRO
          </div>
          <div className="flex items-center gap-2 font-black text-2xl tracking-tighter">
            <Users className="text-primary" /> 500+ CLIENTS
          </div>
        </div>
      </div>
    </section>
  );
}
