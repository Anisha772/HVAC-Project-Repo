
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon: LucideIcon;
  trend?: "up" | "down" | "stable";
  status?: "normal" | "warning" | "critical";
  className?: string;
}

export function StatCard({ title, value, unit, icon: Icon, status = "normal", className }: StatCardProps) {
  return (
    <Card className={cn(
      "backdrop-blur-md bg-card/50 border-white/10 overflow-hidden relative",
      status === "warning" && "border-yellow-500/50 bg-yellow-500/10",
      status === "critical" && "border-red-500/50 bg-red-500/10",
      className
    )}>
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Icon className="w-24 h-24" />
      </div>
      
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider flex items-center gap-2">
          <Icon className="w-4 h-4" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline gap-1">
          <span className={cn(
            "text-4xl font-bold font-mono tracking-tight",
            status === "warning" && "text-yellow-500",
            status === "critical" && "text-red-500",
            status === "normal" && "text-foreground"
          )}>
            {value}
          </span>
          {unit && <span className="text-sm text-muted-foreground font-mono">{unit}</span>}
        </div>
      </CardContent>
    </Card>
  );
}
