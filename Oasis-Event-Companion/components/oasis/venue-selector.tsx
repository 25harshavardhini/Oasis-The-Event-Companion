"use client";

import { MapPin, ChevronDown, Check } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useVenuesQuery } from "@/lib/queries/use-venues-query";
import { motion, AnimatePresence } from "framer-motion";

interface VenueSelectorProps {
  selectedId: string;
  onSelect: (id: string) => void;
}

export function VenueSelector({ selectedId, onSelect }: VenueSelectorProps) {
  const { data: venues, isLoading } = useVenuesQuery();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeVenue = venues?.find(v => v.id === selectedId);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (isLoading || !venues) {
    return (
      <div className="w-full h-10 animate-pulse bg-surface/50 rounded-xl border border-border/30" />
    );
  }

  return (
    <div className="relative w-full" ref={containerRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-surface border border-border/50 hover:border-primary/50 transition-all group"
      >
        <div className="flex items-center gap-3">
          <div className="p-1.5 rounded-lg bg-primary/10 text-primary">
            <MapPin className="w-4 h-4" />
          </div>
          <div className="text-left">
            <p className="text-[10px] uppercase font-bold tracking-widest text-muted leading-tight">Current Venue</p>
            <p className="text-sm font-bold text-foreground leading-tight">{activeVenue?.name || "Select Venue"}</p>
          </div>
        </div>
        <ChevronDown className={`w-4 h-4 text-muted transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 4, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="absolute z-[100] top-full left-0 right-0 overflow-hidden rounded-2xl border border-border/50 bg-background/95 backdrop-blur-xl shadow-2xl p-1"
          >
            <div className="max-h-[280px] overflow-y-auto custom-scrollbar">
              {venues.map((venue) => (
                <button
                  key={venue.id}
                  onClick={() => {
                    onSelect(venue.id);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between p-3 rounded-xl transition-all ${
                    selectedId === venue.id 
                      ? "bg-primary/10 text-primary" 
                      : "hover:bg-surface text-muted hover:text-foreground"
                  }`}
                >
                  <div className="flex flex-col items-start gap-0.5">
                    <span className="text-sm font-bold">{venue.name}</span>
                    <span className="text-[10px] font-medium uppercase tracking-wider opacity-80">{venue.phase.replace('_', ' ')}</span>
                  </div>
                  {selectedId === venue.id && <Check className="w-4 h-4" />}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
