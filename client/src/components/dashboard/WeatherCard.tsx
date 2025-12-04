
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WeatherData } from "@/lib/mock-weather";
import { Cloud, CloudRain, CloudSun, Sun, Wind } from "lucide-react";

interface WeatherCardProps {
  data: WeatherData | null;
  loading?: boolean;
}

export function WeatherCard({ data, loading }: WeatherCardProps) {
  if (loading) {
    return <Card className="animate-pulse h-full bg-card/50 border-white/10"><CardContent className="p-6" /></Card>;
  }

  if (!data) return null;

  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case 'clear sky': return <Sun className="w-12 h-12 text-orange-400" />;
      case 'cloudy': return <Cloud className="w-12 h-12 text-gray-400" />;
      case 'rain': return <CloudRain className="w-12 h-12 text-blue-400" />;
      case 'partly cloudy': return <CloudSun className="w-12 h-12 text-yellow-200" />;
      default: return <Wind className="w-12 h-12 text-cyan-400" />;
    }
  };

  return (
    <Card className="h-full backdrop-blur-md bg-gradient-to-br from-blue-950/40 to-slate-950/40 border-blue-500/20">
      <CardHeader>
        <CardTitle className="text-sm font-medium text-blue-200 uppercase tracking-wider">Outside Weather</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-3xl font-bold font-mono text-white">{data.city}</h3>
            <p className="text-blue-200/70">{data.condition}</p>
          </div>
          {getWeatherIcon(data.condition)}
        </div>
        
        <div className="grid grid-cols-2 gap-4 mt-2">
          <div className="bg-white/5 rounded-lg p-3">
            <p className="text-xs text-muted-foreground">Temperature</p>
            <p className="text-2xl font-mono font-bold">{data.temperature}°C</p>
          </div>
          <div className="bg-white/5 rounded-lg p-3">
            <p className="text-xs text-muted-foreground">Humidity</p>
            <p className="text-2xl font-mono font-bold">{data.humidity}%</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
