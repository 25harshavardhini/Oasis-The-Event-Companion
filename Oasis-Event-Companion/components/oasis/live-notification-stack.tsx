"use client";

import { useState } from "react";
import { VenueAlert } from "@/lib/schemas/alerts";
import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, AlertTriangle, Info, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface LiveNotificationStackProps {
  alerts: VenueAlert[];
}

export function LiveNotificationStack({ alerts }: LiveNotificationStackProps) {
  const [dismissedIds, setDismissedIds] = useState<Set<string>>(new Set());

  const visibleAlerts = alerts.filter(a => !dismissedIds.has(a.id));

  const handleDismiss = (id: string) => {
    setDismissedIds(prev => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  if (visibleAlerts.length === 0) return null;

  return (
    <div className="flex flex-col gap-3 w-full" aria-live="polite">
      <AnimatePresence>
        {visibleAlerts.map(alert => {
          
          let alertColor = "bg-primary/10 border-primary/20 text-primary";
          let Icon = Info;
          
          if (alert.severity === "actionable") {
            alertColor = "bg-warning/10 border-warning/20 text-warning-foreground";
            Icon = AlertTriangle;
          } else if (alert.severity === "critical") {
            alertColor = "bg-danger border-danger/50 text-danger-foreground shadow-lg shadow-danger/20";
            Icon = AlertCircle;
          }

          return (
            <motion.div
              key={alert.id}
              initial={{ height: 0, opacity: 0, scale: 0.95 }}
              animate={{ height: "auto", opacity: 1, scale: 1 }}
              exit={{ height: 0, opacity: 0, scale: 0.95, overflow: "hidden" }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className={`relative flex gap-3 p-4 rounded-xl border ${alertColor}`}
              role={alert.severity === "critical" ? "alert" : "status"}
              aria-live={alert.severity === "critical" ? "assertive" : "polite"}
            >
              <div className="shrink-0 mt-0.5">
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1 space-y-1">
                <h4 className="font-semibold">{alert.title}</h4>
                <p className="text-sm opacity-90">{alert.message}</p>
              </div>
              
              {alert.isDismissible && (
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="shrink-0 w-6 h-6 rounded-full opacity-70 hover:opacity-100 hover:bg-black/10 -mt-1 -mr-1"
                  onClick={() => handleDismiss(alert.id)}
                  aria-label="Dismiss alert"
                >
                  <X className="w-4 h-4" />
                </Button>
              )}
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
