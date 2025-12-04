import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarClock } from "lucide-react";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

export function Scheduler() {
  const hours = Array.from({ length: 24 }, (_, i) => i);
  
  // Mock schedule blocks
  const schedule = [
    { start: 0, end: 6, mode: "Eco", color: "bg-green-500/20 border-green-500/50 text-green-700 dark:text-green-300" },
    { start: 6, end: 8, mode: "Pre-Cool", color: "bg-blue-500/20 border-blue-500/50 text-blue-700 dark:text-blue-300" },
    { start: 8, end: 18, mode: "Comfort", color: "bg-orange-500/20 border-orange-500/50 text-orange-700 dark:text-orange-300" },
    { start: 18, end: 20, mode: "Evening", color: "bg-purple-500/20 border-purple-500/50 text-purple-700 dark:text-purple-300" },
    { start: 20, end: 24, mode: "Eco", color: "bg-green-500/20 border-green-500/50 text-green-700 dark:text-green-300" },
  ];

  const getBlockForHour = (hour: number) => {
    return schedule.find(block => hour >= block.start && hour < block.end);
  };

  return (
    <Card className="col-span-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-medium flex items-center gap-2">
          <CalendarClock className="w-5 h-5 text-primary" />
          Smart Schedule (Today)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="w-full whitespace-nowrap rounded-md border">
          <div className="flex w-max space-x-0 min-w-full">
            {hours.map((hour) => {
              const block = getBlockForHour(hour);
              return (
                <div key={hour} className="flex flex-col w-16 border-r last:border-r-0">
                   <div className="h-8 bg-muted/30 text-[10px] flex items-center justify-center border-b">
                     {hour}:00
                   </div>
                   <div className={`h-16 flex items-center justify-center text-[10px] font-medium p-1 text-center ${block?.color || 'bg-background'}`}>
                     {block?.mode}
                   </div>
                </div>
              );
            })}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
        <div className="flex gap-4 mt-4 text-xs text-muted-foreground justify-center">
            <div className="flex items-center gap-1"><div className="w-3 h-3 bg-green-500/20 border border-green-500/50 rounded"></div> Eco Mode</div>
            <div className="flex items-center gap-1"><div className="w-3 h-3 bg-orange-500/20 border border-orange-500/50 rounded"></div> Comfort Mode</div>
            <div className="flex items-center gap-1"><div className="w-3 h-3 bg-blue-500/20 border border-blue-500/50 rounded"></div> Pre-Cool</div>
        </div>
      </CardContent>
    </Card>
  );
}
