"use client";

import { useMemo, useState, useEffect } from "react";
import { useVenueDashboardQuery } from "@/lib/queries/use-venue-dashboard-query";
import { VenueSelector } from "@/components/oasis/venue-selector";
import { DashboardPayload } from "@/lib/schemas/dashboard";
import { VenueStatusShell } from "@/components/oasis/venue-status-shell";
import { GateRecommendationCard } from "@/components/oasis/gate-recommendation-card";
import { QueueComparisonSheet } from "@/components/oasis/queue-comparison-sheet";
import { LiveNotificationStack } from "@/components/oasis/live-notification-stack";
import { AIConciergePanel } from "@/components/oasis/ai-concierge-panel";
import { Bell, Zap, Navigation, X, Timer, MapPin } from "lucide-react";
import { toast } from "sonner";
import { SkeletonDashboard } from "@/components/oasis/skeleton-dashboard";
import { motion, AnimatePresence } from "framer-motion";

interface NavigationState {
  targetName: string;
  distance: number;
  eta: number;
}

interface DashboardLiveViewProps {
  initialData: DashboardPayload;
}

export function DashboardLiveView({ initialData }: DashboardLiveViewProps) {
  const [selectedVenueId, setSelectedVenueId] = useState("phoenix-palassio-lucknow");
  const [activeNav, setActiveNav] = useState<NavigationState | null>(null);
  const [aiTrigger, setAiTrigger] = useState<string | null>(null);

  const { data: dashboard, isLoading } = useVenueDashboardQuery(selectedVenueId);
  const data = dashboard || initialData;

  const { currentZone, densityScore, densityBand, updatedAt, gates, queues, alerts } = data;

  // Simulation Logic: Decrement distance and ETA every 3 seconds
  useEffect(() => {
    if (!activeNav) return;

    const interval = setInterval(() => {
      setActiveNav(prev => {
        if (!prev) return null;
        if (prev.distance <= 5) {
          toast.success("Arrived!", { description: `You have reached ${prev.targetName}.` });
          return null;
        }
        return {
          ...prev,
          distance: Math.max(0, prev.distance - 5),
          eta: Math.max(0, prev.eta - (prev.distance % 2 === 0 ? 1 : 0))
        };
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [activeNav]);

  const handleStartNav = (name: string, waitMin: number, distance: number) => {
    setActiveNav({
      targetName: name,
      distance: distance,
      eta: Math.ceil(distance / 60) + waitMin
    });
    
    // Auto-trigger AI explanation
    setAiTrigger(`Explain the fastest route to ${name} from my current location.`);
    
    // Reset trigger after a delay so it can be re-triggered later
    setTimeout(() => setAiTrigger(null), 1000);
  };

  const bestGate = useMemo(() => {
    if (!gates || gates.length === 0) return null;
    return [...gates].reduce((prev, current) => 
      (prev.estimatedWaitMin < current.estimatedWaitMin) ? prev : current
    );
  }, [gates]);

  const foodOptions = useMemo(() => queues.filter(q => q.category === 'food'), [queues]);
  const restroomOptions = useMemo(() => queues.filter(q => q.category === 'restroom'), [queues]);

  // Only show skeleton if we have neither live data nor initial static data
  if (isLoading && !data) return <SkeletonDashboard />;

  return (
    <div className="w-full max-w-2xl space-y-6">
      <AnimatePresence>
        {activeNav && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden sticky top-0 z-50 -mx-4 px-4 bg-primary text-primary-foreground shadow-2xl"
          >
            <div className="py-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center animate-pulse">
                  <Navigation className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest opacity-80 leading-none mb-1">Navigating to</h4>
                  <p className="text-sm font-bold truncate max-w-[180px]">{activeNav.targetName}</p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="flex flex-col items-center">
                  <div className="flex items-center gap-1.5 text-xs font-bold">
                    <Timer className="w-3.5 h-3.5" /> {activeNav.eta} min
                  </div>
                  <div className="text-[10px] opacity-70 font-bold uppercase tracking-tighter">ETA</div>
                </div>
                <div className="flex flex-col items-center">
                  <div className="flex items-center gap-1.5 text-xs font-bold">
                    <MapPin className="w-3.5 h-3.5" /> {activeNav.distance}m
                  </div>
                  <div className="text-[10px] opacity-70 font-bold uppercase tracking-tighter">Dist</div>
                </div>
                <button 
                  onClick={() => setActiveNav(null)}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            {/* Progress indicator */}
            <div className="h-1 bg-white/10 w-full overflow-hidden">
               <motion.div 
                 className="h-full bg-white/50" 
                 initial={{ width: "100%" }}
                 animate={{ width: "15%" }}
                 transition={{ duration: activeNav.eta * 60, ease: "linear" }}
               />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="flex justify-between items-center py-4 mb-2 -mx-4 px-4 border-b border-border/30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-background font-bold text-xl shadow-lg shadow-primary/20 ring-1 ring-white/20">
            <Zap className="w-6 h-6 fill-current" />
          </div>
          <div>
            <h1 className="text-xl font-heading font-bold text-foreground leading-tight tracking-tight">
              Oasis Event Companion
            </h1>
            <p className="text-muted text-[10px] font-bold uppercase tracking-widest opacity-70">Infrastructure Intelligence</p>
          </div>
        </div>
        <button 
          onClick={() => toast.info("Emergency Override Enabled", { description: "You are now receiving all high-priority infrastructure alerts." })}
          className="p-2.5 rounded-full bg-surface border border-border/50 relative transition-transform hover:scale-105 active:scale-95 text-foreground shadow-sm"
        >
          <Bell className="w-5 h-5 text-muted hover:text-primary transition-colors" />
          {alerts.length > 0 && (
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-danger rounded-full border border-surface shadow-sm animate-pulse" />
          )}
        </button>
      </header>

      <div className="px-1">
        <VenueSelector selectedId={selectedVenueId} onSelect={setSelectedVenueId} />
      </div>

      {alerts.length > 0 && <LiveNotificationStack alerts={alerts} />}

      <VenueStatusShell
        zoneName={currentZone}
        densityScore={densityScore}
        densityBand={densityBand}
        updatedAt={updatedAt}
        confidence="live"
      >
        <div className="pt-2">
          <h3 className="text-xs font-semibold mb-3 text-primary uppercase tracking-[0.2em]">Fastest Entry Path</h3>
          {bestGate && (
            <GateRecommendationCard
              onNavigate={(name, wait, dist) => handleStartNav(name, wait, dist)}
              recommendation={{
                gateName: bestGate.name,
                waitMin: bestGate.estimatedWaitMin,
                reason: `Optimized route based on ${data.venueName} live flow telemetry.`
              }}
            />
          )}
        </div>
      </VenueStatusShell>

      <div className="grid grid-cols-2 gap-4">
        <QueueComparisonSheet 
          onNavigate={(_, name, wait, dist) => handleStartNav(name, wait, dist)}
          options={foodOptions} 
          categoryName="Food" 
        />
        <QueueComparisonSheet 
          onNavigate={(_, name, wait, dist) => handleStartNav(name, wait, dist)}
          options={restroomOptions} 
          categoryName="Restrooms" 
        />
      </div>

      <AIConciergePanel venueId={selectedVenueId} triggerQuery={aiTrigger} />
    </div>
  );
}
