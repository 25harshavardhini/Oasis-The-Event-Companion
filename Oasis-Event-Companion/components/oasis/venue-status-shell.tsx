"use client";

import { useMemo } from "react";
import { formatRelativeTime } from "@/lib/utils";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

interface VenueStatusShellProps {
  zoneName: string;
  densityScore: number;
  densityBand: 'low' | 'moderate' | 'high' | 'critical';
  recommendedGate?: string;
  estimatedWaitMin?: number;
  updatedAt: string;
  confidence: 'historical' | 'blended' | 'live';
  children?: React.ReactNode;
}

export function VenueStatusShell({
  zoneName,
  densityScore,
  densityBand,
  updatedAt,
  confidence,
  children
}: VenueStatusShellProps) {

  const densityConfig = useMemo(() => {
    switch (densityBand) {
      case "low": return { color: "bg-success", text: "text-success", label: "Clear" };
      case "moderate": return { color: "bg-warning", text: "text-warning", label: "Moderate" };
      case "high": return { color: "bg-attention", text: "text-attention", label: "High Density" };
      case "critical": return { color: "bg-danger animate-pulse", text: "text-danger", label: "Critical Load" };
      default: return { color: "bg-surface", text: "text-foreground", label: "Unknown" };
    }
  }, [densityBand]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 rounded-2xl glass-card space-y-4"
    >
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-xl font-heading font-semibold tracking-tight">{zoneName}</h2>
          <div className="flex items-center gap-2 mt-2">
            <span className={`w-2.5 h-2.5 rounded-full ${densityConfig.color} ${densityConfig.color === 'bg-success' ? 'shadow-[0_0_10px_rgba(46,204,113,0.4)]' : ''}`} />
            <span className={`text-sm font-semibold ${densityConfig.text}`}>{densityConfig.label}</span>
            <span className="text-xs text-foreground/40 font-mono tabular-nums">({densityScore.toFixed(2)} P/m²)</span>
          </div>
        </div>
        
        <div className="flex flex-col items-end gap-1.5">
          {confidence === "historical" ? (
             <Badge variant="outline" className="text-[10px] font-bold uppercase tracking-wider text-muted border-border">Base Config</Badge>
          ) : (
            <Badge variant="default" className="text-[10px] font-bold uppercase tracking-wider bg-primary text-primary-foreground teal-glow">
              {confidence === "live" ? "Live Telemetry" : "Filtered"}
            </Badge>
          )}
        </div>
      </div>
      
      {children}
    </motion.div>
  );
}
