import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { LayoutDashboard, CloudSun, Zap, Wind } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navigation() {
  const [location] = useLocation();

  const links = [
    { href: "/", label: "Dashboard", icon: LayoutDashboard },
    { href: "/air-quality", label: "Air Quality", icon: Wind },
    { href: "/weather", label: "Weather", icon: CloudSun },
    { href: "/energy", label: "Energy", icon: Zap },
  ];

  return (
    <nav className="fixed left-0 top-0 h-full w-20 lg:w-64 border-r bg-card/50 backdrop-blur-xl z-50 flex flex-col p-4 gap-2 transition-all duration-300">
      <div className="h-12 flex items-center justify-center lg:justify-start px-2 mb-6">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
            <Wind className="w-5 h-5 text-primary-foreground" />
        </div>
        <span className="font-bold text-xl ml-3 hidden lg:block bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent">
          SmartHVAC
        </span>
      </div>

      <div className="space-y-2">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location === link.href;
          
          return (
            <Link key={link.href} href={link.href}>
              <Button
                variant={isActive ? "secondary" : "ghost"}
                className={cn(
                  "w-full justify-center lg:justify-start h-12 lg:px-4 relative group overflow-hidden",
                  isActive && "bg-primary/10 text-primary hover:bg-primary/15 shadow-sm"
                )}
              >
                {isActive && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-full" />
                )}
                <Icon className={cn("w-5 h-5 lg:mr-3 transition-colors", isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
                <span className={cn("hidden lg:block font-medium", isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")}>
                  {link.label}
                </span>
              </Button>
            </Link>
          );
        })}
      </div>
      
      <div className="mt-auto p-4 bg-secondary/10 rounded-xl hidden lg:block">
        <div className="text-xs font-medium text-muted-foreground mb-2">System Status</div>
        <div className="flex items-center gap-2 text-sm font-bold text-green-500">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Online
        </div>
      </div>
    </nav>
  );
}
