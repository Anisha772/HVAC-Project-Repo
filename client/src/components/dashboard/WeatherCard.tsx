
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WeatherData } from "@/lib/mock-weather";
import { Cloud, CloudRain, CloudSun, Sun, Wind, MapPin } from "lucide-react";

interface WeatherCardProps {
  data: WeatherData | null;
  loading?: boolean;
}

export function WeatherCard({ data, loading }: WeatherCardProps) {
  if (loading) {
    return <Card className="animate-pulse h-full bg-card/50 border-none"><CardContent className="p-6" /></Card>;
  }

  if (!data) return null;

  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case 'clear sky': return <Sun className="w-16 h-16 text-orange-400 drop-shadow-[0_0_15px_rgba(251,146,60,0.5)]" />;
      case 'cloudy': return <Cloud className="w-16 h-16 text-gray-400" />;
      case 'rain': return <CloudRain className="w-16 h-16 text-blue-400" />;
      case 'partly cloudy': return <CloudSun className="w-16 h-16 text-yellow-200" />;
      default: return <Wind className="w-16 h-16 text-cyan-400" />;
    }
  };

  return (
    <Card className="h-full border-none shadow-xl bg-gradient-to-br from-blue-950/80 to-slate-900/80 backdrop-blur-xl relative overflow-hidden group">
      {/* Decorative gradient blob */}
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl pointer-events-none group-hover:bg-blue-500/30 transition-colors duration-500" />
      
      <CardContent className="p-8 flex flex-col justify-between h-full relative z-10">
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center gap-2 text-blue-200/80 mb-1">
              <MapPin className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-widest">Location</span>
            </div>
            <h3 className="text-3xl font-bold text-white tracking-tight">{data.city}</h3>
            <p className="text-lg text-blue-200 font-medium mt-1">{data.condition}</p>
          </div>
          <div className="p-2">
            {getWeatherIcon(data.condition)}
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="bg-white/5 rounded-2xl p-4 backdrop-blur-sm border border-white/5">
            <p className="text-xs text-blue-200/60 uppercase tracking-wider font-bold mb-1">Temp</p>
            <p className="text-3xl font-mono font-bold text-white">{data.temperature}°</p>
          </div>
          <div className="bg-white/5 rounded-2xl p-4 backdrop-blur-sm border border-white/5">
            <p className="text-xs text-blue-200/60 uppercase tracking-wider font-bold mb-1">Humidity</p>
            <p className="text-3xl font-mono font-bold text-white">{data.humidity}<span className="text-base align-top opacity-60">%</span></p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
