import React from "react";
import Link from "next/link";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  changeType: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  color: string;
  href?: string;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  changeType,
  icon: Icon,
  color,
  href,
}) => {
  const changeColor = {
    positive: "text-emerald-600 bg-emerald-50 border-emerald-100",
    negative: "text-rose-600 bg-rose-50 border-rose-100",
    neutral: "text-slate-600 bg-slate-50 border-slate-100",
  }[changeType];

  const CardContent = (
    <div className={cn(
      "bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 relative overflow-hidden transition-all duration-500 group",
      href && "hover:shadow-2xl hover:shadow-slate-200/50 hover:-translate-y-1 cursor-pointer"
    )}>
      {/* Decorative Glow */}
      <div className={cn(
        "absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-2xl",
        color
      )} />

      <div className="flex items-start justify-between relative z-10">
        <div className="space-y-4">
          <div className="space-y-1">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 group-hover:text-slate-500 transition-colors">{title}</p>
            <p className="text-3xl font-black text-slate-900 tracking-tighter">{value}</p>
          </div>
          
          <div
            className={cn(
              "inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border transition-transform duration-500 group-hover:scale-105",
              changeColor
            )}
          >
            {change}
          </div>
        </div>

        <div className={cn(
          "p-4 rounded-[1.25rem] shadow-xl transition-all duration-500 group-hover:rotate-6 group-hover:scale-110",
          color
        )}>
          <Icon size={24} className="text-white stroke-[2.5]" />
        </div>
      </div>
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block w-full">
        {CardContent}
      </Link>
    );
  }

  return CardContent;
};

export default StatCard;
