"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { CheckCircle2, ChevronRight, Loader2 } from "lucide-react";

type FormValues = {
  fullName: string;
  phone: string;
  email: string;
  pickup: string;
  destination: string;
  cargoType: string;
  weight: string;
  date: string;
  notes: string;
};

export function TransportForm({ className }: { className?: string }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>();

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log("Form Data:", data);
    setIsSubmitting(false);
    setIsSuccess(true);
    reset();
  };

  if (isSuccess) {
    return (
      <div className="bg-white p-8 rounded-2xl shadow-xl flex flex-col items-center justify-center text-center space-y-4 animate-in zoom-in-95 duration-300">
        <CheckCircle2 className="w-16 h-16 text-green-500 mb-2" />
        <h3 className="font-heading font-bold text-2xl text-primary">Request Received!</h3>
        <p className="text-muted-foreground">
          Thank you for choosing Kulib Trading. Our logistics team will call you within 30 minutes to finalize your quote.
        </p>
        <Button 
          variant="primary" 
          onClick={() => setIsSuccess(false)}
          className="mt-4"
        >
          Send Another Request
        </Button>
      </div>
    );
  }

  return (
    <div className={className}>
      <form 
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 rounded-2xl shadow-2xl space-y-4 border border-black/5"
      >
        <div className="space-y-1 mb-6">
          <h3 className="font-heading font-bold text-xl text-primary">Get a Free Quote</h3>
          <p className="text-sm text-muted-foreground">Fill in the details for an intermediate price estimate.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-bold uppercase tracking-wider text-primary/60">Full Name *</label>
            <input
              {...register("fullName", { required: true })}
              placeholder="John Doe"
              className="w-full px-4 py-2.5 rounded-lg border border-black/10 focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none transition-all text-sm"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold uppercase tracking-wider text-primary/60">Phone Number *</label>
            <input
              {...register("phone", { required: true })}
              placeholder="+251 9..."
              className="w-full px-4 py-2.5 rounded-lg border border-black/10 focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none transition-all text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-bold uppercase tracking-wider text-primary/60">Pickup Location *</label>
            <input
              {...register("pickup", { required: true })}
              placeholder="City or Region"
              className="w-full px-4 py-2.5 rounded-lg border border-black/10 focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none transition-all text-sm"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold uppercase tracking-wider text-primary/60">Destination *</label>
            <input
              {...register("destination", { required: true })}
              placeholder="Djibouti or City"
              className="w-full px-4 py-2.5 rounded-lg border border-black/10 focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none transition-all text-sm"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold uppercase tracking-wider text-primary/60">Cargo Type *</label>
          <select
            {...register("cargoType", { required: true })}
            className="w-full px-4 py-2.5 rounded-lg border border-black/10 focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none transition-all text-sm bg-white"
          >
            <option value="">Select Category</option>
            <option value="General">General Cargo</option>
            <option value="Liquid">Liquid / Fuels</option>
            <option value="Perishable">Perishables (Cold Chain)</option>
            <option value="Heavy">Heavy Machinery</option>
            <option value="Construction">Construction Materials</option>
          </select>
        </div>

        <Button 
          type="submit" 
          variant="accent" 
          disabled={isSubmitting}
          className="w-full h-12 text-base shadow-lg shadow-accent/20 group"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              Submit Quote Request
              <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </Button>

        <p className="text-[10px] text-center text-muted-foreground mt-4">
          By submitting, you agree to our Terms of Service and Privacy Policy.
        </p>
      </form>
    </div>
  );
}
