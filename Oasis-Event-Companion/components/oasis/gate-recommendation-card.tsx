"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin, Clock } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface GateRecommendation {
  gateName: string;
  waitMin: number;
  distanceMeters?: number;
  reason: string;
}

interface GateRecommendationCardProps {
  recommendation: GateRecommendation;
  onNavigate?: (name: string, waitMin: number, distance: number) => void;
}

export function GateRecommendationCard({ recommendation, onNavigate }: GateRecommendationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.1 }}
    >
      <Card className="bg-primary/5 border-primary/20 overflow-hidden relative group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[50px] -mr-16 -mt-16 rounded-full" />
        <CardHeader className="pb-2">
          <CardTitle className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/70">Recommended Access</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between items-end relative z-10">
            <div className="space-y-1">
              <h3 className="text-3xl font-bold font-heading text-foreground tracking-tight">{recommendation.gateName}</h3>
              <div className="flex items-center gap-4 text-sm font-bold">
                <span className="flex items-center gap-1.5 text-primary tabular-nums">
                  <Clock className="w-4 h-4" /> {recommendation.waitMin} min
                </span>
                {recommendation.distanceMeters && (
                  <span className="flex items-center gap-1.5 text-muted tabular-nums">
                    <MapPin className="w-4 h-4" /> {recommendation.distanceMeters}m
                  </span>
                )}
              </div>
              <p className="text-xs text-muted mt-2 italic leading-relaxed max-w-[200px]">{recommendation.reason}</p>
            </div>
            <Button 
              size="icon" 
              onClick={() => {
                toast.success("Navigation Initialized", { description: `Optimal route to ${recommendation.gateName} synced to your device.` });
                onNavigate?.(recommendation.gateName, recommendation.waitMin, recommendation.distanceMeters || 150);
              }}
              className="rounded-xl w-12 h-12 bg-primary text-primary-foreground teal-glow hover:scale-105 active:scale-95 transition-all"
            >
              <ArrowRight className="w-6 h-6" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
