"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { TransportForm } from "@/components/ui/TransportForm";
import { ShieldCheck, Clock, Globe } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-truck.png"
          alt="Kulib Trading Fleet"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-transparent z-10" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-20 w-full">
        {/* Text Content */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-accent/20 border border-accent/30 px-4 py-1.5 rounded-full text-accent text-sm font-bold tracking-wide uppercase"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            Trusted by 500+ Businesses
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-heading font-black text-white leading-[1.1]"
          >
            Connecting <span className="text-secondary-foreground text-accent">Ethiopia</span> to the World.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-white/70 max-w-lg leading-relaxed"
          >
            Reliable transport and logistics solutions from Addis Ababa to Djibouti. 
            With a fleet of 100+ trucks, we move your cargo safely and on time.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-6"
          >
            <div className="flex items-center gap-3 text-white">
              <div className="bg-white/10 p-2 rounded-full">
                <ShieldCheck className="w-5 h-5 text-accent" />
              </div>
              <span className="text-sm font-semibold">100% Insured</span>
            </div>
            <div className="flex items-center gap-3 text-white">
              <div className="bg-white/10 p-2 rounded-full">
                <Globe className="w-5 h-5 text-accent" />
              </div>
              <span className="text-sm font-semibold">Ethiopia & Djibouti</span>
            </div>
            <div className="flex items-center gap-3 text-white">
              <div className="bg-white/10 p-2 rounded-full">
                <Clock className="w-5 h-5 text-accent" />
              </div>
              <span className="text-sm font-semibold">24/7 Monitoring</span>
            </div>
          </motion.div>
        </div>

        {/* Right Side - Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="lg:justify-self-end w-full max-w-md"
        >
          <TransportForm />
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent z-20" />
    </section>
  );
}
