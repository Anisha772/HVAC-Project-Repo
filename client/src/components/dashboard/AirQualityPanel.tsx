import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Wind, AlertCircle, CheckCircle, CloudFog } from "lucide-react";

export function AirQualityPanel() {
  // Mock AQI Data
  const metrics = [
    { label: "PM2.5", value: 12, unit: "µg/m³", status: "Good", color: "text-green-500" },
    { label: "PM10", value: 45, unit: "µg/m³", status: "Moderate", color: "text-yellow-500" },
    { label: "VOCs", value: 0.3, unit: "ppm", status: "Excellent", color: "text-emerald-500" },
    { label: "Radon", value: 0.4, unit: "pCi/L", status: "Safe", color: "text-green-500" },
  ];

  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-medium flex items-center gap-2">
          <Wind className="w-5 h-5 text-primary" />
          Air Quality Index (AQI)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between mb-6 p-4 bg-secondary/20 rounded-lg border border-secondary/50">
          <div className="flex items-center gap-3">
             <div className="p-3 bg-green-500/20 rounded-full">
               <CloudFog className="w-6 h-6 text-green-500" />
             </div>
             <div>
               <div className="text-2xl font-bold">42</div>
               <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Good Air Quality</div>
             </div>
          </div>
          <CheckCircle className="w-8 h-8 text-green-500/50" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="space-y-1 p-2 rounded hover:bg-muted/50 transition-colors">
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground font-medium">{metric.label}</span>
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-secondary ${metric.color}`}>
                  {metric.status}
                </span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-lg font-bold">{metric.value}</span>
                <span className="text-[10px] text-muted-foreground">{metric.unit}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-4 flex items-center gap-2 text-[10px] text-muted-foreground border-t border-border/50 pt-3">
          <AlertCircle className="w-3 h-3 text-blue-500" />
          <span>HEPA filtration active in all zones.</span>
        </div>
      </CardContent>
    </Card>
  );
}
