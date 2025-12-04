
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Thermometer, Droplets, Users, Heart } from "lucide-react";

interface ManualOverrideProps {
  temp: number;
  setTemp: (val: number) => void;
  humidity: number;
  setHumidity: (val: number) => void;
  occupancy: boolean;
  setOccupancy: (val: boolean) => void;
  preference: string;
  setPreference: (val: string) => void;
}

export function ManualOverride({
  temp, setTemp,
  humidity, setHumidity,
  occupancy, setOccupancy,
  preference, setPreference
}: ManualOverrideProps) {
  return (
    <Card className="h-full border-none shadow-xl bg-card/50 backdrop-blur-xl">
      <CardHeader className="pb-2 border-b border-white/5">
        <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Manual Simulation Controls</CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-8">
        
        {/* Temperature Slider */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <Label className="flex items-center gap-2">
              <Thermometer className="w-4 h-4 text-primary" />
              Indoor Temperature
            </Label>
            <span className="font-mono font-bold text-lg">{temp}°C</span>
          </div>
          <Slider 
            value={[temp]} 
            min={15} 
            max={35} 
            step={0.5} 
            onValueChange={(val) => setTemp(val[0])}
            className="cursor-pointer"
          />
        </div>

        {/* Humidity Slider */}
        <div className="space-y-4">
           <div className="flex justify-between items-center">
            <Label className="flex items-center gap-2">
              <Droplets className="w-4 h-4 text-blue-400" />
              Indoor Humidity
            </Label>
            <span className="font-mono font-bold text-lg">{humidity}%</span>
          </div>
          <Slider 
            value={[humidity]} 
            min={0} 
            max={100} 
            step={1} 
            onValueChange={(val) => setHumidity(val[0])}
            className="cursor-pointer"
          />
        </div>

        {/* Occupancy Toggle */}
        <div className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/5">
          <Label className="flex items-center gap-2 cursor-pointer">
            <Users className="w-4 h-4 text-purple-400" />
            Room Occupancy
          </Label>
          <Switch 
            checked={occupancy} 
            onCheckedChange={setOccupancy}
          />
        </div>

        {/* Comfort Preference */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2 mb-2">
            <Heart className="w-4 h-4 text-pink-400" />
            Comfort Preference
          </Label>
          <Select value={preference} onValueChange={setPreference}>
            <SelectTrigger className="bg-white/5 border-white/10">
              <SelectValue placeholder="Select preference" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="balanced">Balanced (Standard)</SelectItem>
              <SelectItem value="eco">Eco-Focused (Save Energy)</SelectItem>
              <SelectItem value="comfort">Max Comfort (Tight Control)</SelectItem>
            </SelectContent>
          </Select>
        </div>

      </CardContent>
    </Card>
  );
}
