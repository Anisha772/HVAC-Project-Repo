import { useCity } from "@/lib/city-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Wind, AlertCircle, CheckCircle, CloudFog, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

export default function AirQuality() {
  const { city, setCity } = useCity();
  const { toast } = useToast();
  
  // Generate deterministic "random" data based on city name string length + distinct char codes
  // This is a simple way to make sure "New York" always gives different data than "London" but stays consistent
  const generateCityData = (cityName: string) => {
    const seed = cityName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    
    const aqi = (seed % 150) + 20; // Range 20 - 170
    const pm25 = (seed % 30) + 5;
    const pm10 = (seed % 60) + 10;
    const voc = ((seed % 100) / 100).toFixed(2);
    const radon = ((seed % 200) / 100).toFixed(2);
    
    return { aqi, pm25, pm10, voc, radon };
  };

  const [data, setData] = useState(generateCityData(city));

  useEffect(() => {
    setData(generateCityData(city));
  }, [city]);

  const getAQIStatus = (val: number) => {
    if (val < 50) return { label: "Good", color: "text-green-500", bg: "bg-green-500/20", icon: CheckCircle };
    if (val < 100) return { label: "Moderate", color: "text-yellow-500", bg: "bg-yellow-500/20", icon: CloudFog };
    return { label: "Unhealthy", color: "text-red-500", bg: "bg-red-500/20", icon: AlertCircle };
  };

  const status = getAQIStatus(data.aqi);
  const StatusIcon = status.icon;

  const metrics = [
    { label: "PM2.5", value: data.pm25, unit: "µg/m³", status: data.pm25 < 12 ? "Good" : "Fair", color: data.pm25 < 12 ? "text-green-500" : "text-yellow-500" },
    { label: "PM10", value: data.pm10, unit: "µg/m³", status: data.pm10 < 54 ? "Good" : "Fair", color: data.pm10 < 54 ? "text-green-500" : "text-yellow-500" },
    { label: "VOCs", value: data.voc, unit: "ppm", status: parseFloat(data.voc) < 0.5 ? "Excellent" : "Acceptable", color: "text-emerald-500" },
    { label: "Radon", value: data.radon, unit: "pCi/L", status: parseFloat(data.radon) < 1.0 ? "Safe" : "Monitor", color: "text-green-500" },
  ];

  return (
    <div className="space-y-8 p-6 lg:p-12 max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-mono tracking-tight mb-1">Air Quality Monitor</h1>
          <p className="text-muted-foreground flex items-center gap-2">
            <Wind className="w-4 h-4 text-blue-500" />
            Real-time Atmospheric Analysis
          </p>
        </div>

        <div className="relative flex-1 md:w-64">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Enter City..." 
              defaultValue={city}
              className="pl-9 bg-background/50 border-primary/20"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  setCity(e.currentTarget.value);
                  toast({
                    title: "Location Updated",
                    description: `Analysing air quality for ${e.currentTarget.value}...`,
                  });
                }
              }}
            />
        </div>
      </div>

      {/* Main AQI Display */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="lg:col-span-1 h-full">
            <CardHeader>
                <CardTitle>Live AQI Index</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center py-8">
                <div className={`w-48 h-48 rounded-full ${status.bg} flex items-center justify-center mb-6 border-4 border-background ring-4 ring-border`}>
                    <div className="text-center">
                        <div className="text-6xl font-bold">{data.aqi}</div>
                        <div className={`text-lg font-medium ${status.color}`}>{status.label}</div>
                    </div>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                    <StatusIcon className={`w-5 h-5 ${status.color}`} />
                    <span>Air quality is currently {status.label.toLowerCase()} in {city}.</span>
                </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
             {metrics.map((metric) => (
                <Card key={metric.label}>
                    <CardContent className="pt-6">
                        <div className="flex justify-between items-start mb-2">
                            <div className="text-sm text-muted-foreground font-medium">{metric.label}</div>
                            <div className={`text-[10px] font-bold px-2 py-1 rounded-full bg-secondary ${metric.color}`}>
                                {metric.status}
                            </div>
                        </div>
                        <div className="flex items-baseline gap-1">
                            <div className="text-3xl font-bold">{metric.value}</div>
                            <div className="text-xs text-muted-foreground">{metric.unit}</div>
                        </div>
                    </CardContent>
                </Card>
             ))}
          </div>
      </div>

      {/* Recommendations */}
      <Card>
        <CardHeader>
            <CardTitle>Health Recommendations</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-secondary/20 rounded-lg border border-border/50">
                    <h4 className="font-medium mb-2">Ventilation</h4>
                    <p className="text-sm text-muted-foreground">
                        {data.aqi > 100 
                            ? "Keep windows closed. Use mechanical ventilation with HEPA filters." 
                            : "Natural ventilation is safe. You can open windows for fresh air."}
                    </p>
                </div>
                <div className="p-4 bg-secondary/20 rounded-lg border border-border/50">
                    <h4 className="font-medium mb-2">Outdoor Activity</h4>
                    <p className="text-sm text-muted-foreground">
                        {data.aqi > 100 
                            ? "Reduce prolonged or heavy exertion. Take more breaks during outdoor activities." 
                            : "Enjoy outdoor activities. Great day for a walk or run."}
                    </p>
                </div>
                <div className="p-4 bg-secondary/20 rounded-lg border border-border/50">
                    <h4 className="font-medium mb-2">Sensitive Groups</h4>
                    <p className="text-sm text-muted-foreground">
                        {data.aqi > 50 
                            ? "People with respiratory issues should monitor symptoms." 
                            : "Air quality is satisfactory and poses little or no risk."}
                    </p>
                </div>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
