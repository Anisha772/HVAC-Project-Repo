
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { fetchMockWeather, WeatherData } from "@/lib/mock-weather";
import { useEffect, useState } from "react";
import { CloudRain, Sun, Wind, ThermometerSun } from "lucide-react";

import { useCity } from "@/lib/city-context";

export function WeatherInsights() {
  const { city } = useCity();
  const [forecast, setForecast] = useState<any[]>([]);

  useEffect(() => {
    // Mock 5-day forecast
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
    const mockForecast = days.map(day => ({
      day,
      temp: Math.floor(Math.random() * (28 - 18) + 18),
      condition: Math.random() > 0.5 ? 'Sunny' : 'Cloudy',
      humidity: Math.floor(Math.random() * (80 - 40) + 40)
    }));
    setForecast(mockForecast);
  }, []);

  return (
    <div className="space-y-6 p-6 lg:p-12 max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-mono tracking-tight mb-2">Weather Insights</h1>
        <p className="text-muted-foreground">Predictive analysis for HVAC optimization in <span className="text-primary font-semibold">{city}</span>.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-gradient-to-br from-orange-500/20 to-background border-none shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ThermometerSun className="w-5 h-5 text-orange-400" />
              Heat Load Prediction
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg mb-4">Expect high cooling demand tomorrow afternoon due to predicted solar gain.</p>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold font-mono text-orange-400">+15%</span>
              <span className="text-muted-foreground">Energy Load</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500/20 to-background border-none shadow-xl">
          <CardHeader>
             <CardTitle className="flex items-center gap-2">
              <Wind className="w-5 h-5 text-blue-400" />
              Ventilation Opportunity
            </CardTitle>
          </CardHeader>
           <CardContent>
            <p className="text-lg mb-4">Low humidity predicted for Thursday morning. Ideal for free cooling.</p>
             <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold font-mono text-green-400">-8%</span>
              <span className="text-muted-foreground">Energy Savings</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <h2 className="text-xl font-bold mt-8 mb-4">5-Day Forecast Impact</h2>
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
        {forecast.map((day, i) => (
          <Card key={i} className="bg-card/30 border-white/5 backdrop-blur-sm">
            <CardContent className="p-4 text-center">
              <div className="text-sm font-bold uppercase text-muted-foreground mb-2">{day.day}</div>
              <div className="mb-2">
                {day.condition === 'Sunny' ? <Sun className="w-8 h-8 mx-auto text-yellow-400" /> : <CloudRain className="w-8 h-8 mx-auto text-blue-400" />}
              </div>
              <div className="text-2xl font-bold font-mono">{day.temp}°</div>
              <div className="text-xs text-muted-foreground mt-1">Load: {day.temp > 24 ? 'High' : 'Med'}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
