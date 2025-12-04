
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HVACDecision } from "@/lib/hvac";
import { Fan, Thermometer, Zap, Gauge } from "lucide-react";
import { cn } from "@/lib/utils";

interface HVACPanelProps {
  decision: HVACDecision;
}

export function HVACPanel({ decision }: HVACPanelProps) {
  return (
    <Card className="relative overflow-hidden border-none shadow-2xl bg-gradient-to-br from-card/90 to-card/40 backdrop-blur-xl">
      <div className={cn(
        "absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(circle_at_50%_120%,var(--tw-gradient-stops))]",
        decision.status === 'optimal' && "from-primary via-transparent to-transparent",
        decision.status === 'warning' && "from-yellow-500 via-transparent to-transparent",
        decision.status === 'saving' && "from-emerald-500 via-transparent to-transparent"
      )} />
      
      <CardHeader className="pb-2 border-b border-white/5 relative z-10">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <Gauge className="w-5 h-5 text-primary" />
            System Status
          </CardTitle>
          <div className={cn(
            "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border shadow-[0_0_10px_rgba(0,0,0,0.2)]",
            decision.status === 'optimal' && "bg-green-500/20 text-green-400 border-green-500/30",
            decision.status === 'warning' && "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
            decision.status === 'saving' && "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
          )}>
            {decision.status === 'saving' ? 'ECO MODE' : 'ACTIVE'}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="pt-8 pb-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          
          {/* Left: Mode Display */}
          <div className="space-y-4">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium mb-2">Current Operation Mode</p>
              <div className="flex items-center gap-4">
                <div className={cn(
                  "p-4 rounded-2xl shadow-lg",
                  decision.status === 'optimal' && "bg-primary/20 text-primary",
                  decision.status === 'warning' && "bg-yellow-500/20 text-yellow-500",
                  decision.status === 'saving' && "bg-emerald-500/20 text-emerald-500"
                )}>
                  <Fan className={cn("w-8 h-8", decision.status === 'optimal' && "animate-spin-slow")} />
                </div>
                <div>
                  <h2 className="text-4xl font-bold tracking-tight">{decision.mode}</h2>
                  <p className="text-sm text-muted-foreground mt-1">{decision.reason}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Metrics */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-background/40 border border-white/5 backdrop-blur-md">
              <div className="flex items-center gap-2 mb-2 text-primary">
                <Thermometer className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider">Target Temp</span>
              </div>
              <div className="text-3xl font-mono font-bold tracking-tighter">
                {decision.setpoint}
                <span className="text-sm ml-1 text-muted-foreground">°C</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-background/40 border border-white/5 backdrop-blur-md">
               <div className="flex items-center gap-2 mb-2 text-emerald-400">
                <Zap className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider">Efficiency</span>
              </div>
              <div className="w-full bg-white/5 h-2 rounded-full mt-4 overflow-hidden">
                <div 
                  className={cn("h-full rounded-full transition-all duration-500 shadow-[0_0_10px_currentColor]", 
                    decision.status === 'saving' ? "w-[95%] bg-emerald-500 text-emerald-500" : "w-[60%] bg-primary text-primary"
                  )} 
                />
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-[10px] text-muted-foreground uppercase">Standard</span>
                <span className="text-[10px] text-muted-foreground uppercase">Ultra Eco</span>
              </div>
            </div>
          </div>

        </div>
      </CardContent>
    </Card>
  );
}
