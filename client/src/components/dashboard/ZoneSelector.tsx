import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LayoutGrid } from "lucide-react";

interface ZoneSelectorProps {
  currentZone: string;
  onZoneChange: (zone: string) => void;
}

export const ZONES = [
  { id: "lobby", name: "Main Lobby", type: "Public" },
  { id: "conference", name: "Conference Room A", type: "Meeting" },
  { id: "server", name: "Server Room", type: "Critical" },
  { id: "office", name: "Open Office", type: "Workspace" },
];

export function ZoneSelector({ currentZone, onZoneChange }: ZoneSelectorProps) {
  return (
    <div className="flex items-center gap-2 bg-card p-2 rounded-lg border border-border/50 shadow-sm">
      <LayoutGrid className="w-4 h-4 text-muted-foreground ml-2" />
      <span className="text-sm font-medium text-muted-foreground hidden sm:inline">Zone:</span>
      <Select value={currentZone} onValueChange={onZoneChange}>
        <SelectTrigger className="w-[180px] h-8 border-0 bg-transparent focus:ring-0 font-semibold">
          <SelectValue placeholder="Select Zone" />
        </SelectTrigger>
        <SelectContent>
          {ZONES.map((zone) => (
            <SelectItem key={zone.id} value={zone.id}>
              <div className="flex flex-col text-left">
                <span>{zone.name}</span>
                <span className="text-[10px] text-muted-foreground uppercase tracking-wider">{zone.type}</span>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
