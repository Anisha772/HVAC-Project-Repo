
import { useState, useEffect } from "react";
import { StatCard } from "@/components/dashboard/StatCard";
import { WeatherCard } from "@/components/dashboard/WeatherCard";
import { HVACPanel } from "@/components/dashboard/HVACPanel";
import { TrendCharts } from "@/components/dashboard/TrendCharts";
import { generateIndoorSensorData, getHVACDecision, IndoorData, HVACDecision } from "@/lib/hvac";
import { fetchMockWeather, WeatherData } from "@/lib/mock-weather";
import { Thermometer, Droplets, Wind, Users, RefreshCw, Settings2, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import bgImage from "@assets/generated_images/abstract_modern_smart_building_glass_facade_background.png";

export default function Dashboard() {
  const [city, setCity] = useState("New York");
  const [tempCity, setTempCity] = useState("New York");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [sensors, setSensors] = useState<IndoorData>(generateIndoorSensorData());
  const [decision, setDecision] = useState<HVACDecision>(getHVACDecision(sensors));
  const [history, setHistory] = useState<Array<{time: string, temperature: number, co2: number}>>([]);
  const [refreshRate, setRefreshRate] = useState(5); // seconds
  const { toast } = useToast();

  // Simulate Data Stream
  useEffect(() => {
    const interval = setInterval(() => {
      const newData = generateIndoorSensorData();
      setSensors(newData);
      setDecision(getHVACDecision(newData));
      
      setHistory(prev => {
        const newHistory = [...prev, {
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          temperature: newData.temperature,
          co2: newData.co2
        }];
        return newHistory.slice(-10); // Keep last 10 points
      });
    }, refreshRate * 1000);

    return () => clearInterval(interval);
  }, [refreshRate]);

  // Fetch Weather on City Change
  useEffect(() => {
    fetchMockWeather(city).then(setWeather);
  }, [city]);

  const handleRefresh = () => {
    setCity(tempCity);
    toast({
      title: "System Refreshed",
      description: `Updated weather data for ${tempCity}`,
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden font-sans selection:bg-primary/30">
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

      <div className="relative z-10 flex h-screen overflow-hidden">
        
        {/* Sidebar */}
        <aside className="w-80 bg-sidebar/50 backdrop-blur-xl border-r border-white/10 p-6 flex flex-col gap-8 hidden lg:flex">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-primary rounded-lg">
                <Building2 className="w-6 h-6 text-primary-foreground" />
              </div>
              <h1 className="text-2xl font-bold font-mono tracking-tight">SmartHVAC<span className="text-primary">.ai</span></h1>
            </div>
            <p className="text-sm text-muted-foreground">Building Optimization System v2.0</p>
          </div>

          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase text-muted-foreground tracking-wider flex items-center gap-2">
                <Settings2 className="w-3 h-3" /> Configuration
              </h3>
              
              <div className="space-y-2">
                <Label htmlFor="city">City Location</Label>
                <div className="flex gap-2">
                  <Input 
                    id="city" 
                    value={tempCity} 
                    onChange={(e) => setTempCity(e.target.value)}
                    className="bg-background/50 border-white/10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="apikey">API Key (OpenWeather)</Label>
                <Input 
                  id="apikey" 
                  type="password" 
                  value="••••••••••••••••" 
                  disabled 
                  className="bg-background/50 border-white/10 opacity-50"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label>Refresh Rate</Label>
                  <span className="text-xs font-mono text-primary">{refreshRate}s</span>
                </div>
                <Slider 
                  value={[refreshRate]} 
                  min={1} 
                  max={60} 
                  step={1} 
                  onValueChange={(val) => setRefreshRate(val[0])}
                />
              </div>

              <Button onClick={handleRefresh} className="w-full font-bold" size="lg">
                <RefreshCw className="w-4 h-4 mr-2" />
                Apply Settings
              </Button>
            </div>

            <Separator className="bg-white/10" />
            
            <div className="p-4 rounded-lg bg-primary/5 border border-primary/10">
              <h4 className="text-sm font-bold text-primary mb-2">System Status</h4>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Engine Online
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Sensors Connected
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6 lg:p-12">
          <div className="max-w-7xl mx-auto space-y-8">
            
            {/* Mobile Header */}
            <div className="lg:hidden flex justify-between items-center mb-6">
              <h1 className="text-xl font-bold font-mono">SmartHVAC.ai</h1>
              <Button variant="outline" size="sm" onClick={handleRefresh}>
                <RefreshCw className="w-4 h-4" />
              </Button>
            </div>

            {/* Top Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Weather Widget */}
              <div className="md:col-span-4 lg:col-span-3">
                <WeatherCard data={weather} loading={!weather} />
              </div>

              {/* HVAC Main Panel */}
              <div className="md:col-span-8 lg:col-span-9">
                <HVACPanel decision={decision} />
              </div>
            </div>

            {/* Sensor Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard 
                title="Indoor Temp" 
                value={sensors.temperature} 
                unit="°C" 
                icon={Thermometer} 
                status={sensors.temperature > 27 || sensors.temperature < 20 ? 'warning' : 'normal'}
              />
              <StatCard 
                title="Humidity" 
                value={sensors.humidity} 
                unit="%" 
                icon={Droplets} 
              />
              <StatCard 
                title="CO2 Level" 
                value={sensors.co2} 
                unit="ppm" 
                icon={Wind} 
                status={sensors.co2 > 1000 ? 'critical' : 'normal'}
              />
              <StatCard 
                title="Occupancy" 
                value={sensors.occupancy ? "Occupied" : "Vacant"} 
                icon={Users} 
                status={sensors.occupancy ? 'normal' : 'warning'}
              />
            </div>

            {/* Charts */}
            <TrendCharts history={history} />

          </div>
        </main>
      </div>
    </div>
  );
}
