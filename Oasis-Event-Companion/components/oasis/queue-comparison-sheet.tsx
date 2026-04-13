"use client";

import { useMemo, useState } from "react";
import { QueueOption } from "@/lib/schemas/queue";
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetTrigger 
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin, ArrowRight } from "lucide-react";
import { toast } from "sonner";

interface QueueComparisonSheetProps {
  options: QueueOption[];
  categoryName: string;
  onNavigate?: (id: string, name: string, waitMin: number, distance: number) => void;
}

export function QueueComparisonSheet({ options, categoryName, onNavigate }: QueueComparisonSheetProps) {
  const [sortMode, setSortMode] = useState<"wait" | "distance">("wait");

  const sortedOptions = useMemo(() => {
    return [...options].sort((a, b) => {
      if (sortMode === "wait") return a.estimatedWaitMin - b.estimatedWaitMin;
      return a.distanceMeters - b.distanceMeters;
    });
  }, [options, sortMode]);

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" className="w-full h-12 text-sm font-semibold border-[#30363D] bg-surface/50 hover:bg-surface hover:text-primary transition-all rounded-xl">
          {categoryName} Telemetry
        </Button>
      </SheetTrigger>
      <SheetContent side="bottom" className="h-[80vh] bg-background border-[#30363D]/50 rounded-t-[2.5rem] p-0 overflow-hidden shadow-2xl">
        <div className="w-12 h-1.5 bg-[#30363D] rounded-full mx-auto mt-4 mb-2" />
        <SheetHeader className="px-6 py-6 border-b border-[#30363D]/20">
          <SheetTitle className="text-2xl font-heading font-bold text-left tracking-tight">Nearby {categoryName}</SheetTitle>
          <div className="flex gap-2.5 mt-5">
            <Button 
              variant="secondary"
              size="sm" 
              onClick={() => setSortMode("wait")}
              className={`rounded-full px-5 h-9 font-bold text-[10px] uppercase tracking-wider transition-all ${sortMode === "wait" ? "bg-primary text-primary-foreground teal-glow" : "bg-surface border border-border"}`}
            >
              Shortest Wait
            </Button>
            <Button 
              variant="secondary"
              size="sm" 
              onClick={() => setSortMode("distance")}
              className={`rounded-full px-5 h-9 font-bold text-[10px] uppercase tracking-wider transition-all ${sortMode === "distance" ? "bg-primary text-primary-foreground teal-glow" : "bg-surface border border-border"}`}
            >
              Nearest Only
            </Button>
          </div>
        </SheetHeader>
        
        <div className="space-y-4 overflow-y-auto px-6 py-8 pb-12 max-h-[calc(80vh-140px)]">
          {sortedOptions.map((opt, index) => (
            <div 
              key={opt.id} 
              className={`p-5 rounded-[1.25rem] border transition-all ${index === 0 ? "border-primary/40 bg-primary/5 shadow-sm" : "border-border bg-surface/30"}`}
            >
              <div className="flex justify-between items-start mb-3">
                <h4 className="font-bold text-lg tracking-tight text-foreground">{opt.name}</h4>
                {index === 0 && <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-0 text-[10px] font-bold uppercase tracking-widest px-2.5">Rec Engine Best</Badge>}
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm font-bold mb-5">
                <span className="flex items-center gap-2 text-primary tabular-nums"><Clock className="w-4 h-4" /> {opt.estimatedWaitMin} mins wait</span>
                <span className="flex items-center gap-2 text-muted tabular-nums"><MapPin className="w-4 h-4" /> {opt.distanceMeters}m away</span>
              </div>
              <Button 
                onClick={() => {
                  toast.success("Route Updated", { description: `Navigating to ${opt.name} (${opt.estimatedWaitMin} min wait).` });
                  onNavigate?.(opt.id, opt.name, opt.estimatedWaitMin, opt.distanceMeters);
                }}
                className="w-full h-11 bg-surface hover:bg-background border border-border text-foreground font-bold text-xs uppercase tracking-widest transition-all justify-between rounded-xl px-5"
              >
                Navigate Now <ArrowRight className="w-4 h-4 text-primary" />
              </Button>
            </div>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}
