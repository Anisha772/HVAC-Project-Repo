
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { LayoutDashboard, CloudSun, Zap, Building2 } from "lucide-react";

export function Navigation() {
  const [location] = useLocation();

  const navItems = [
    { path: "/", label: "Dashboard", icon: LayoutDashboard },
    { path: "/weather", label: "Weather Insights", icon: CloudSun },
    { path: "/energy", label: "Energy Analytics", icon: Zap },
  ];

  return (
    <aside className="w-20 lg:w-64 bg-sidebar/80 backdrop-blur-xl border-r border-white/10 flex flex-col h-full fixed left-0 top-0 z-50 transition-all duration-300">
      <div className="p-6 flex items-center gap-3 mb-6">
        <div className="p-2 bg-primary rounded-lg shrink-0">
          <Building2 className="w-6 h-6 text-primary-foreground" />
        </div>
        <h1 className="text-xl font-bold font-mono tracking-tight hidden lg:block">SmartHVAC<span className="text-primary">.ai</span></h1>
      </div>

      <nav className="flex-1 px-3 space-y-2">
        {navItems.map((item) => {
          const isActive = location === item.path;
          return (
            <Link key={item.path} href={item.path}>
              <a className={cn(
                "flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group",
                isActive 
                  ? "bg-primary/10 text-primary font-semibold shadow-[0_0_15px_rgba(var(--primary),0.2)]" 
                  : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
              )}>
                <item.icon className={cn("w-5 h-5", isActive && "animate-pulse")} />
                <span className="hidden lg:block">{item.label}</span>
                
                {isActive && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary hidden lg:block shadow-[0_0_5px_currentColor]" />
                )}
              </a>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
