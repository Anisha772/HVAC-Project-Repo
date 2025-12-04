
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HVACDecision } from "@/lib/hvac";
import { Fan, Thermometer, Zap, Leaf } from "lucide-react";
import { cn } from "@/lib/utils";

interface HVACPanelProps {
  decision: HVACDecision;
}

export function HVACPanel({ decision }: HVACPanelProps) {
  return (
    <Card className="backdrop-blur-xl bg-card/60 border-primary/20 shadow-lg shadow-primary/5 h-full">
      <CardHeader className="pb-2 border-b border-white/5">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <Fan className={cn("w-5 h-5", decision.status === 'optimal' ? 'text-primary animate-spin-slow' : 'text-muted-foreground')} />
            HVAC Control Engine
          </CardTitle>
          <div className={cn(
            "px-2 py-1 rounded text-xs font-bold uppercase tracking-wider border",
            decision.status === 'optimal' && "bg-green-500/10 text-green-400 border-green-500/20",
            decision.status === 'warning' && "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
            decision.status === 'saving' && "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
          )}>
            {decision.status === 'saving' ? 'ECO MODE' : 'ACTIVE'}
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-6 space-y-6">
        
        {/* Mode Display */}
        <div className="space-y-2">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Current Operation Mode</p>
          <div className="text-3xl font-bold font-mono text-primary">{decision.mode}</div>
          <p className="text-sm text-muted-foreground">{decision.reason}</p>
        </div>

        {/* Setpoint Display */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
            <div className="flex items-center gap-2 mb-1 text-primary">
              <Thermometer className="w-4 h-4" />
              <span className="text-xs font-bold uppercase">Target Setpoint</span>
            </div>
            <div className="text-2xl font-mono font-bold">
              {decision.setpoint}
              <span className="text-sm ml-1">°C</span>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-white/5 border border-white/10">
             <div className="flex items-center gap-2 mb-1 text-muted-foreground">
              <Zap className="w-4 h-4" />
              <span className="text-xs font-bold uppercase">Efficiency</span>
            </div>
            <div className="w-full bg-white/10 h-2 rounded-full mt-3 overflow-hidden">
              <div 
                className={cn("h-full rounded-full transition-all duration-500", 
                  decision.status === 'saving' ? "w-[95%] bg-emerald-500" : "w-[60%] bg-primary"
                )} 
              />
            </div>
            <div className="flex justify-between mt-1">
              <span className="text-xs text-muted-foreground">Standard</span>
              <span className="text-xs text-emerald-400">Ultra Eco</span>
            </div>
          </div>
        </div>

      </CardContent>
    </Card>
  );
}
