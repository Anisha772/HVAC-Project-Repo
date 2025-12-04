import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, TrendingDown, DollarSign } from "lucide-react";
import { useEffect, useState } from "react";

interface CostEstimatorProps {
  isEcoMode: boolean;
  powerUsageKw: number;
}

export function CostEstimator({ isEcoMode, powerUsageKw }: CostEstimatorProps) {
  const [cost, setCost] = useState(0);
  const [savings, setSavings] = useState(0);
  const RATE_PER_KWH = 0.12; // $0.12 per kWh

  useEffect(() => {
    // Simulate real-time cost accumulation
    const interval = setInterval(() => {
      setCost(prev => prev + (powerUsageKw * RATE_PER_KWH / 3600)); // Cost per second
      if (isEcoMode) {
        setSavings(prev => prev + ((powerUsageKw * 0.3) * RATE_PER_KWH / 3600)); // Assuming 30% savings
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [isEcoMode, powerUsageKw]);

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-medium flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-primary" />
          Real-time Energy Cost
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col items-center justify-center py-4">
            <div className="text-4xl font-mono font-bold tracking-tighter">
                ${cost.toFixed(4)}
            </div>
            <div className="text-xs text-muted-foreground uppercase tracking-widest mt-1">Current Session Cost</div>
        </div>

        <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col p-3 bg-primary/5 rounded-lg border border-primary/10">
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Zap className="w-3 h-3" /> Current Load
                </span>
                <span className="text-lg font-bold">{powerUsageKw.toFixed(1)} kW</span>
            </div>
            <div className="flex flex-col p-3 bg-green-500/5 rounded-lg border border-green-500/10">
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <TrendingDown className="w-3 h-3" /> Est. Savings
                </span>
                <span className="text-lg font-bold text-green-600 dark:text-green-400">${savings.toFixed(4)}</span>
            </div>
        </div>
        
        {isEcoMode && (
            <div className="text-xs text-center text-green-500 animate-pulse font-medium">
                Eco Mode Active: Saving ~30% Energy
            </div>
        )}
      </CardContent>
    </Card>
  );
}
