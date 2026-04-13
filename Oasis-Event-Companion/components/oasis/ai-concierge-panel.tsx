"use client";

import { useState, useCallback, useEffect } from "react";
import { useConciergeMutation } from "@/lib/queries/use-concierge-mutation";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot, User, Send, ShieldCheck, AlertCircle } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "ai";
  content: string;
  isVerified?: boolean;
  sourceBadges?: string[];
  suggestedPrompts?: string[];
}

interface AIConciergePanelProps {
  venueId: string;
  triggerQuery?: string | null;
}

export function AIConciergePanel({ venueId, triggerQuery }: AIConciergePanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init",
      role: "ai",
      content: "Systems online. I am the Oasis Intelligence Concierge. How can I optimize your routing or assist with amenity telemetry today?",
      isVerified: true,
      suggestedPrompts: ["Nearest open restroom", "Fastest gate right now"],
    }
  ]);

  const { mutate: askConcierge, isPending } = useConciergeMutation();

  const handleSend = useCallback((text: string) => {
    if (!text.trim() || isPending) return;

    const userMsgId = Math.random().toString(36).substring(7);
    setMessages(prev => [...prev, { id: userMsgId, role: "user", content: text }]);
    setQuery("");

    askConcierge({ query: text, venueId }, {
      onSuccess: (data) => {
        setMessages(prev => [
          ...prev, 
          {
            id: data.id,
            role: "ai",
            content: data.answer,
            isVerified: data.isVerifiedResouce,
            sourceBadges: data.sourceBadges,
            suggestedPrompts: data.suggestedPrompts,
          }
        ]);
      }
    });
  }, [isPending, askConcierge, venueId]);

  // Handle external triggers (e.g., from Navigation)
  useEffect(() => {
    if (triggerQuery) {
      setIsOpen(true);
      handleSend(triggerQuery);
    }
  }, [triggerQuery, handleSend]);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button size="icon" className="fixed bottom-6 right-6 w-14 h-14 rounded-2xl shadow-teal-glow bg-primary text-primary-foreground hover:bg-primary/90 z-50 transition-all hover:scale-110 active:scale-95 border-0">
          <Bot className="w-7 h-7" />
          <span className="sr-only">Open Intelligence Panel</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full sm:max-w-md bg-background border-l border-border p-0 flex flex-col h-full shadow-2xl">
        <SheetHeader className="p-5 border-b border-border bg-surface/80 backdrop-blur-md">
          <SheetTitle className="flex items-center gap-3 font-heading font-bold text-lg text-primary">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
               <Bot className="w-5 h-5 text-primary" />
            </div>
            Oasis Concierge
          </SheetTitle>
        </SheetHeader>
        
        <ScrollArea className="flex-1 p-6">
          <div className="space-y-8 pb-32">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex gap-4 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                <div className={`shrink-0 w-9 h-9 rounded-xl flex items-center justify-center border ${msg.role === "user" ? "bg-surface border-border" : "bg-primary/10 border-primary/20 text-primary"}`}>
                  {msg.role === "user" ? <User className="w-5 h-5 text-muted" /> : <Bot className="w-5 h-5" />}
                </div>
                
                <div className={`flex flex-col gap-3 max-w-[85%] ${msg.role === "user" ? "items-end" : "items-start"}`}>
                  <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm font-medium ${msg.role === "user" ? "bg-primary text-primary-foreground rounded-tr-none" : "bg-surface border border-border text-foreground rounded-tl-none"}`}>
                    <p>{msg.content}</p>
                  </div>
                  
                  {msg.role === "ai" && (
                    <div className="flex flex-wrap gap-2 mt-1 items-center">
                      <div className={`flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest ${msg.isVerified ? "text-success" : "text-danger"}`}>
                        {msg.isVerified ? <ShieldCheck className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                        {msg.isVerified ? "Verified Telemetry" : "External Data"}
                      </div>
                      {msg.sourceBadges?.map(badge => (
                        <span key={badge} className="text-[9px] font-bold uppercase tracking-wider bg-surface border border-border px-2 py-0.5 rounded-md text-muted">
                          {badge}
                        </span>
                      ))}
                    </div>
                  )}

                  {msg.role === "ai" && msg.suggestedPrompts && msg.suggestedPrompts.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {msg.suggestedPrompts.map(prompt => (
                        <button 
                          key={prompt}
                          onClick={() => handleSend(prompt)}
                          className="text-[11px] font-bold uppercase tracking-wider bg-surface hover:bg-background border border-border rounded-lg px-3 py-2 transition-all text-left text-muted hover:text-primary active:scale-95"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isPending && (
              <div className="flex gap-4 flex-row">
                <div className="shrink-0 w-9 h-9 rounded-xl flex items-center justify-center bg-primary/10 border border-primary/20 text-primary">
                  <Bot className="w-5 h-5" />
                </div>
                <div className="px-4 py-3 rounded-2xl bg-surface border border-border rounded-tl-none flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-primary/50 rounded-full animate-bounce [animation-duration:0.6s]" />
                  <span className="w-1.5 h-1.5 bg-primary/50 rounded-full animate-bounce [animation-duration:0.6s] [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 bg-primary/50 rounded-full animate-bounce [animation-duration:0.6s] [animation-delay:0.4s]" />
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <div className="p-6 border-t border-border bg-background/80 backdrop-blur-md">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(query); }}
            className="flex relative group"
          >
            <Input 
              placeholder="Query Oasis intelligence..." 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pr-14 bg-surface border-border h-14 rounded-2xl focus-visible:ring-primary/30 transition-all font-medium text-foreground"
              maxLength={150}
            />
            <Button 
              type="submit" 
              size="icon" 
              disabled={!query.trim() || isPending}
              className={`absolute right-1.5 top-1.5 w-11 h-11 rounded-xl transition-all ${query.trim() ? "bg-primary text-primary-foreground teal-glow" : "bg-muted text-primary-foreground"}`}
            >
              <Send className="w-5 h-5" />
              <span className="sr-only">Broadcast query</span>
            </Button>
          </form>
          <p className="text-[10px] text-center mt-3 uppercase tracking-widest text-muted font-bold">Encrypted Venue Stream v1.1.0</p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
