"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Truck, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Fleet", href: "/fleet" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6",
        isScrolled
          ? "py-3 bg-white/80 backdrop-blur-md shadow-sm border-b border-black/5"
          : "py-6 bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-2 rounded-lg group-hover:bg-accent transition-colors duration-300">
            <Truck className="w-6 h-6 text-white" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className={cn(
              "font-heading font-bold text-xl tracking-tight transition-colors duration-300",
              isScrolled ? "text-primary" : "text-primary" // Defaulting to primary for visibility on light BG
            )}>
              KULIB <span className="text-accent">TRADING</span>
            </span>
            <span className="text-[10px] font-medium tracking-[0.2em] text-muted-foreground uppercase opacity-70">
              Logistics & Transport
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-primary/80 hover:text-accent transition-colors duration-200"
            >
              {link.name}
            </Link>
          ))}
          <Link href="/get-quote">
            <Button variant="accent" size="sm" className="hidden lg:flex transition-transform hover:scale-105 active:scale-95">
              Get a Quote
            </Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-primary"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-black/5 p-6 md:hidden animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-lg font-semibold text-primary py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link href="/get-quote" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="accent" className="w-full mt-4">
                Get a Quote
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
