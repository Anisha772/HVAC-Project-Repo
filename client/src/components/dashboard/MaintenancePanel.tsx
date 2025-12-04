import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Activity, AlertTriangle, CheckCircle2, Wrench } from "lucide-react";

export function MaintenancePanel() {
  // Mock health data
  const systems = [
    { name: "Air Filter Health", value: 85, status: "Good", color: "bg-green-500" },
    { name: "Duct Airflow Efficiency", value: 92, status: "Optimal", color: "bg-green-500" },
    { name: "Compressor Vibration", value: 12, status: "Normal", color: "bg-green-500" }, // Low is good, but for progress bar logic we might invert or just show text
    { name: "Refrigerant Pressure", value: 78, status: "Check Soon", color: "bg-yellow-500" },
  ];

  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-medium flex items-center gap-2">
          <Wrench className="w-5 h-5 text-primary" />
          System Health & Maintenance
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
            <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3 flex items-center gap-3">
                <CheckCircle2 className="w-8 h-8 text-green-500" />
                <div>
                    <div className="text-sm font-medium text-green-700 dark:text-green-400">Overall Status</div>
                    <div className="text-xl font-bold text-green-600 dark:text-green-300">Healthy</div>
                </div>
            </div>
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3 flex items-center gap-3">
                <Activity className="w-8 h-8 text-blue-500" />
                <div>
                    <div className="text-sm font-medium text-blue-700 dark:text-blue-400">Uptime</div>
                    <div className="text-xl font-bold text-blue-600 dark:text-blue-300">99.8%</div>
                </div>
            </div>
        </div>

        <div className="space-y-4">
            {systems.map((sys) => (
                <div key={sys.name} className="space-y-1">
                    <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">{sys.name}</span>
                        <span className={sys.status === "Check Soon" ? "text-yellow-500 font-bold" : "text-green-500 font-medium"}>
                            {sys.value}% ({sys.status})
                        </span>
                    </div>
                    <Progress value={sys.value} className="h-2" indicatorClassName={sys.color} />
                </div>
            ))}
        </div>

        <div className="pt-2 border-t border-border/50">
            <div className="flex items-start gap-2 text-xs text-muted-foreground bg-muted/50 p-2 rounded">
                <AlertTriangle className="w-4 h-4 text-yellow-500 shrink-0" />
                <p>Predicted maintenance required for <strong>Zone B VAV Box</strong> in approximately 2 weeks based on current wear patterns.</p>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
