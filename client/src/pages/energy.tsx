
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, LineChart, Line } from "recharts";

import { useCity } from "@/lib/city-context";

export function EnergyAnalytics() {
  const { city } = useCity();
  // Mock Energy Data
  const energyData = [
    { name: '00:00', kwh: 2.4, cost: 0.36 },
    { name: '04:00', kwh: 1.8, cost: 0.27 },
    { name: '08:00', kwh: 5.2, cost: 0.78 },
    { name: '12:00', kwh: 8.5, cost: 1.27 },
    { name: '16:00', kwh: 7.8, cost: 1.17 },
    { name: '20:00', kwh: 6.4, cost: 0.96 },
    { name: '23:59', kwh: 3.2, cost: 0.48 },
  ];

  const efficiencyData = [
    { name: 'Mon', score: 85 },
    { name: 'Tue', score: 88 },
    { name: 'Wed', score: 92 },
    { name: 'Thu', score: 78 },
    { name: 'Fri', score: 95 },
    { name: 'Sat', score: 98 },
    { name: 'Sun', score: 96 },
  ];

  return (
    <div className="space-y-6 p-6 lg:p-12 max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-mono tracking-tight mb-2">Energy Analytics</h1>
        <p className="text-muted-foreground">Consumption tracking and efficiency scoring for <span className="text-primary font-semibold">{city}</span>.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="bg-card/50 backdrop-blur-xl border-none shadow-lg">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground uppercase tracking-wider">Daily Usage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-mono font-bold text-primary">35.3 <span className="text-sm text-muted-foreground">kWh</span></div>
          </CardContent>
        </Card>
        <Card className="bg-card/50 backdrop-blur-xl border-none shadow-lg">
           <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground uppercase tracking-wider">Estimated Cost</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-mono font-bold text-green-400">$5.29</div>
          </CardContent>
        </Card>
        <Card className="bg-card/50 backdrop-blur-xl border-none shadow-lg">
           <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground uppercase tracking-wider">Efficiency Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-mono font-bold text-blue-400">A+</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-card/50 backdrop-blur-xl border-none shadow-lg">
          <CardHeader>
            <CardTitle>Energy Consumption (Today)</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={energyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: 'hsl(var(--foreground))' }}
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                />
                <Bar dataKey="kwh" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur-xl border-none shadow-lg">
          <CardHeader>
            <CardTitle>Efficiency Trend (Weekly)</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={efficiencyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis domain={[0, 100]} stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: 'hsl(var(--foreground))' }}
                />
                <Line type="monotone" dataKey="score" stroke="hsl(var(--chart-2))" strokeWidth={3} dot={{fill: 'hsl(var(--chart-2))'}} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
