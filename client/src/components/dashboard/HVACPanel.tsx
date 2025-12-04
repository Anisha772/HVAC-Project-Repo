
import { Card, CardContent } from "@/components/ui/card";
import { HVACDecision } from "@/lib/hvac";
import { Fan, Thermometer, Zap, Power, Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface HVACPanelProps {
  decision: HVACDecision;
}

export function HVACPanel({ decision }: HVACPanelProps) {
  const speakSetpoint = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(
        `The optimum AC set point is ${decision.setpoint} degrees Celsius.`
      );
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <Card className="h-full border-none shadow-xl bg-card/50 backdrop-blur-xl overflow-hidden flex flex-col">
      {/* Header Status Bar */}
      <div className={cn(
        "px-6 py-3 flex items-center justify-between border-b border-white/5",
        decision.status === 'optimal' && "bg-primary/10 text-primary",
        decision.status === 'warning' && "bg-yellow-500/10 text-yellow-500",
        decision.status === 'saving' && "bg-emerald-500/10 text-emerald-500"
      )}>
        <div className="flex items-center gap-2 font-semibold tracking-wide uppercase text-sm">
          <Power className="w-4 h-4" />
          System Status
        </div>
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-6 px-2 text-xs uppercase tracking-wider hover:bg-white/10"
            onClick={speakSetpoint}
          >
            <Volume2 className="w-3 h-3 mr-2" />
            Announce Setpoint
          </Button>
          <div className="font-bold text-sm tracking-wider">
            {decision.status === 'saving' ? 'ECO ACTIVE' : 'NORMAL OPERATION'}
          </div>
        </div>
      </div>
      
      <CardContent className="p-8 flex-1 flex flex-col lg:flex-row items-center justify-between gap-8">
        
        {/* Left: Current Action */}
        <div className="flex-1 w-full space-y-6">
          <div>
            <h3 className="text-sm text-muted-foreground font-medium uppercase tracking-widest mb-4">Current Activity</h3>
            <div className="flex items-start gap-5">
              <div className={cn(
                "p-5 rounded-2xl shadow-inner",
                decision.status === 'optimal' && "bg-primary/10 text-primary",
                decision.status === 'warning' && "bg-yellow-500/10 text-yellow-500",
                decision.status === 'saving' && "bg-emerald-500/10 text-emerald-500"
              )}>
                <Fan className={cn("w-10 h-10", decision.status === 'optimal' && "animate-spin-slow")} />
              </div>
              <div>
                <div className="text-3xl font-bold leading-none mb-2">{decision.mode}</div>
                <p className="text-base text-muted-foreground leading-relaxed max-w-[250px]">{decision.reason}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/5">
            <Zap className={cn(
              "w-5 h-5",
              decision.status === 'saving' ? "text-emerald-500" : "text-primary"
            )} />
            <div className="flex-1">
              <div className="flex justify-between mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                <span>Energy Efficiency</span>
                <span>{decision.status === 'saving' ? 'High' : 'Standard'}</span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div className={cn(
                  "h-full rounded-full transition-all duration-700",
                  decision.status === 'saving' ? "w-[90%] bg-emerald-500" : "w-[65%] bg-primary"
                )} />
              </div>
            </div>
          </div>
        </div>

        {/* Right: The Thermostat (Set Point) */}
        <div className="relative flex-shrink-0">
          {/* Decorative Ring */}
          <div className={cn(
            "w-64 h-64 rounded-full border-8 flex items-center justify-center relative shadow-[0_0_40px_rgba(0,0,0,0.2)]",
            decision.status === 'optimal' && "border-primary/20 bg-gradient-to-br from-primary/5 to-transparent",
            decision.status === 'warning' && "border-yellow-500/20 bg-gradient-to-br from-yellow-500/5 to-transparent",
            decision.status === 'saving' && "border-emerald-500/20 bg-gradient-to-br from-emerald-500/5 to-transparent"
          )}>
             {/* Indicator Dot */}
             <div className={cn(
                "absolute top-0 w-3 h-3 rounded-full shadow-[0_0_10px_currentColor]",
                 decision.status === 'optimal' && "bg-primary text-primary",
                 decision.status === 'warning' && "bg-yellow-500 text-yellow-500",
                 decision.status === 'saving' && "bg-emerald-500 text-emerald-500"
             )} style={{ left: '50%', transform: 'translate(-50%, -50%)' }} />

            <div className="text-center z-10">
              <div className="flex items-center justify-center gap-2 mb-1 text-muted-foreground">
                <Thermometer className="w-5 h-5" />
                <span className="text-sm font-bold uppercase tracking-widest">AC Set Point</span>
              </div>
              <div className={cn(
                "text-7xl font-mono font-bold tracking-tighter flex items-start justify-center",
                decision.status === 'optimal' && "text-primary",
                decision.status === 'warning' && "text-yellow-500",
                decision.status === 'saving' && "text-emerald-500"
              )}>
                {decision.setpoint}
                <span className="text-3xl mt-2 ml-1 opacity-50">°C</span>
              </div>
              <div className="mt-2 text-xs font-medium text-muted-foreground uppercase tracking-widest">
                Target Temperature
              </div>
            </div>
          </div>
        </div>

      </CardContent>
    </Card>
  );
}
