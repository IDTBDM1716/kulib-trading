import React from "react";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  className?: string;
}

export function ServiceCard({ title, description, icon: Icon, className }: ServiceCardProps) {
  return (
    <div className={cn(
      "group bg-white p-8 rounded-2xl border border-black/5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300",
      className
    )}>
      <div className="bg-primary/5 p-4 rounded-xl w-fit group-hover:bg-accent group-hover:text-white transition-colors duration-300">
        <Icon className="w-8 h-8 text-primary group-hover:text-white" />
      </div>
      <h3 className="font-heading font-bold text-xl mt-6 text-primary">{title}</h3>
      <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
        {description}
      </p>
      <div className="mt-6 flex items-center text-accent font-bold text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
        Learn More →
      </div>
    </div>
  );
}
