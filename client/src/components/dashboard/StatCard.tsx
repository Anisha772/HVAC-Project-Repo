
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
      "border-none shadow-lg relative overflow-hidden group transition-all duration-300 hover:translate-y-[-2px]",
      status === "normal" && "bg-card/50 hover:bg-card/70",
      status === "warning" && "bg-yellow-500/10 hover:bg-yellow-500/20",
      status === "critical" && "bg-destructive/10 hover:bg-destructive/20",
      className
    )}>
      <div className={cn(
        "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none",
        "bg-gradient-to-br from-white/5 to-transparent"
      )} />
      
      <CardContent className="p-6 flex items-center justify-between relative z-10">
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">{title}</p>
          <div className="flex items-baseline gap-1">
            <span className={cn(
              "text-3xl font-bold font-mono tracking-tight",
              status === "warning" && "text-yellow-500",
              status === "critical" && "text-destructive",
              status === "normal" && "text-foreground"
            )}>
              {value}
            </span>
            {unit && <span className="text-xs text-muted-foreground font-mono font-medium">{unit}</span>}
          </div>
        </div>
        
        <div className={cn(
          "p-3 rounded-xl",
          status === "normal" && "bg-primary/10 text-primary",
          status === "warning" && "bg-yellow-500/20 text-yellow-500",
          status === "critical" && "bg-destructive/20 text-destructive"
        )}>
          <Icon className="w-6 h-6" />
        </div>
      </CardContent>
    </Card>
  );
}
