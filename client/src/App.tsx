
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/dashboard";
import { WeatherInsights } from "@/pages/weather";
import { EnergyAnalytics } from "@/pages/energy";
import AirQuality from "@/pages/air-quality";
import { Navigation } from "@/components/Navigation";
import bgImage from "@assets/generated_images/abstract_modern_smart_building_glass_facade_background.png";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/air-quality" component={AirQuality} />
      <Route path="/weather" component={WeatherInsights} />
      <Route path="/energy" component={EnergyAnalytics} />
      <Route component={NotFound} />
    </Switch>
  );
}

import { CityProvider } from "@/lib/city-context";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CityProvider>
        <TooltipProvider>
          <Toaster />
          <div className="min-h-screen bg-background text-foreground relative overflow-hidden font-sans selection:bg-primary/30 flex">
             {/* Background Image Overlay */}
            <div 
              className="fixed inset-0 z-0 opacity-20 pointer-events-none"
              style={{
                backgroundImage: `url(${bgImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
            <div className="fixed inset-0 z-0 bg-gradient-to-b from-background/80 via-background/90 to-background pointer-events-none" />
            
            <Navigation />
            
            <main className="flex-1 ml-20 lg:ml-64 relative z-10 overflow-y-auto h-screen">
              <Router />
            </main>
          </div>
        </TooltipProvider>
      </CityProvider>
    </QueryClientProvider>
  );
}

export default App;
