import { memo } from "react";
import type { Stat } from "@/types";

const STATS: Stat[] = [
  { label: "Assets Under Management", value: "$15B+" },
  { label: "Global Markets", value: "40+" },
  { label: "Corporate Clients", value: "2,500+" },
  { label: "Years of Excellence", value: "125" },
];

export function Stats() {
  return (
    <section className="py-20 bg-white relative border-b border-slate-100">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat) => (
            <StatItem key={stat.label} label={stat.label} value={stat.value} />
          ))}
        </div>
      </div>
    </section>
  );
}

const StatItem = memo(({ label, value }: Stat) => {
  return (
    <div className="text-center group cursor-default">
      <div className="text-4xl md:text-5xl font-serif font-bold text-brand-dark mb-2 group-hover:text-brand-gold transition-colors duration-300">
        {value}
      </div>
      <div className="text-sm text-slate-500 font-medium uppercase tracking-wider">
        {label}
      </div>
    </div>
  );
});

StatItem.displayName = "StatItem";
