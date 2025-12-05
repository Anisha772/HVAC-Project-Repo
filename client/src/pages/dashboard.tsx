
import { useState, useEffect } from "react";
import { StatCard } from "@/components/dashboard/StatCard";
import { WeatherCard } from "@/components/dashboard/WeatherCard";
import { HVACPanel } from "@/components/dashboard/HVACPanel";
import { TrendCharts } from "@/components/dashboard/TrendCharts";
import { ManualOverride } from "@/components/dashboard/ManualOverride";
import { VoiceControl } from "@/components/dashboard/VoiceControl";
import { ZoneSelector, ZONES } from "@/components/dashboard/ZoneSelector";
import { MaintenancePanel } from "@/components/dashboard/MaintenancePanel";
import { AirQualityPanel } from "@/components/dashboard/AirQualityPanel";
import { Scheduler } from "@/components/dashboard/Scheduler";
import { CostEstimator } from "@/components/dashboard/CostEstimator";
import { generateIndoorSensorData, getHVACDecision, IndoorData, HVACDecision } from "@/lib/hvac";
import { fetchMockWeather, WeatherData } from "@/lib/mock-weather";
import { Thermometer, Droplets, Wind, Users, RefreshCw, Activity, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import bgImage from "@assets/generated_images/abstract_modern_smart_building_glass_facade_background.png";

import { useCity } from "@/lib/city-context";

export default function Dashboard() {
  const { city, setCity } = useCity();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [currentZone, setCurrentZone] = useState(ZONES[0].id);
  
  // Manual Override State
  const [isManual, setIsManual] = useState(false);
  const [manualTemp, setManualTemp] = useState(24);
  const [manualHumidity, setManualHumidity] = useState(45);
  const [manualOccupancy, setManualOccupancy] = useState(true);
  const [preference, setPreference] = useState("balanced");
  const [isListening, setIsListening] = useState(false);

  // Greeting on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      const greeting = "Welcome to your Smart Building Dashboard. I am ready to assist you with environment control and monitoring.";
      toast({
        title: "System Ready",
        description: greeting,
      });
      
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(greeting);
        window.speechSynthesis.speak(utterance);
      }
    }, 1000); // Slight delay to allow UI to load
    return () => clearTimeout(timer);
  }, []);

  // Effect to simulate data change when switching zones
  useEffect(() => {
    // Reset sensors slightly when zone changes to simulate different room conditions
    if (!isManual) {
       const newData = generateIndoorSensorData();
       setSensors(newData);
       setDecision(getHVACDecision(newData));
    }
  }, [currentZone]);

  const handleVoiceCommand = (command: string) => {
    setIsManual(true); // Enable manual mode to apply changes
    
    let newTemp = manualTemp;
    let newHumidity = manualHumidity;
    let newPref = preference;
    let newOccupancy = manualOccupancy;
    let message = "";
    let setpointMsg = "";

    // Helper to speak text
    const speak = (text: string) => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel(); // Stop previous speech
        const utterance = new SpeechSynthesisUtterance(text);
        window.speechSynthesis.speak(utterance);
      }
    };

    const commandLower = command.toLowerCase();

    // Multilingual Keyword Matching (Including Native Scripts for robustness)
    
    const isHot = [
      // English
      "hot", "sweating", "burning", "warm", "boiling", "melting", "turn on ac", "ac on", "summer", "heat",
      // Hindi
      "garmi", "garam", "paseena", "tapman", "ac chalao", "bohot garam", "garami", "on karo",
      "गर्मी", "गर्म", "पसीना", "तापमान",
      // Kannada
      "sheke", "bisi", "uri", "bevaru", "ac haaku", "thumba sheke", "kaayuthide", "bisilu", "uri sheke", 
      "ac on maadu", "ac on madi", "sheke aaguthide", "tumba sheke",
      "ಶಖೆ", "ಬಿಸಿ", "ಉರಿ", "ಬೆವರು", "ಎಸಿ ಹಾಕು", "ತುಂಬಾ ಶಖೆ", "ಕಾಯುತ್ತಿದೆ", "ಬಿಸಿಲು", "ಎಸಿ ಆನ್ ಮಾಡಿ", "ಶಖೆ ಆಗುತ್ತಿದೆ"
    ].some(keyword => commandLower.includes(keyword));

    const isCold = [
      // English
      "cold", "freezing", "shivering", "chilly", "ice", "turn on heater", "heater on", "winter", "coolness",
      // Hindi
      "thandi", "sardi", "thanda", "kaamp", "heater chalao", "thand",
      "ठंडी", "सर्दी", "ठंडा", "कांप", "हीटर",
      // Kannada
      "chali", "thampu", "nadugu", "heater haaku", "thampagide", "tumba chali", "chali agtide",
      "heater on maadu", "heater on madi",
      "ಚಳಿ", "ತಂಪು", "ನಡುಗು", "ಹೀಟರ್ ಹಾಕು", "ತಂಪಾಗಿದೆ", "ತುಂಬಾ ಚಳಿ", "ಹೀಟರ್ ಆನ್ ಮಾಡಿ"
    ].some(keyword => commandLower.includes(keyword));

    const isRainy = [
      // English
      "rain", "rainy", "humid", "humidity", "wet", "monsoon", "sticky", "muggy",
      // Hindi
      "baarish", "barish", "nami", "chipchipa", "geela",
      "बारिश", "नमी", "चिपचिपा", "गीला",
      // Kannada
      "male", "malle", "teva", "tevamsha", "thampu gaali", "teva jaasthi",
      "ಮಳೆ", "ತೇವಾಂಶ", "ತಂಪು ಗಾಳಿ", "ತೇವಾಂಶ ಜಾಸ್ತಿ"
    ].some(keyword => commandLower.includes(keyword));

    const isEco = [
      // English
      "eco", "save", "energy", "bill", "efficient", "green", "savings",
      // Hindi
      "bachao", "bijli", "kam", "kifayati", "bachat",
      "बचाओ", "बिजली", "कम", "किफायती", "बचत",
      // Kannada
      "ulisi", "vidyut", "power", "bill", "kammi", "current ulisi", "ulitaaya", "currentulisi",
      "ಉಳಿಸಿ", "ವಿದ್ಯುತ್", "ಬಿಲ್", "ಕಮ್ಮಿ", "ಕರೆಂಟ್ ಉಳಿಸಿ", "ಉಳಿತಾಯ"
    ].some(keyword => commandLower.includes(keyword));

    const isComfort = [
      // English
      "comfort", "normal", "relax", "good", "fine", "okay", "reset", "standard",
      // Hindi
      "aaram", "theek", "sahi", "mast", "samanya",
      "आराम", "ठीक", "सही", "मस्त", "सामान्य",
      // Kannada
      "aaraama", "sari", "chennagide", "sama", "normal aagi", "aramagide", "normal madi",
      "ಆರಾಮ", "ಸರಿ", "ಚೆನ್ನಾಗಿದೆ", "ಸಮ", "ನಾರ್ಮಲ್ ಆಗಿ", "ಆರಾಮಾಗಿದೆ"
    ].some(keyword => commandLower.includes(keyword));

    const isOff = [
      // English
      "off", "stop", "shutdown", "leave", "vacant", "going out", "exit", "power off",
      // Hindi
      "band", "ruko", "jaa raha hu", "khali", "band karo",
      "बंद", "रुको", "जा रहा हूं", "खाली", "बंद करो",
      // Kannada
      "nillisi", "bandh", "hoguthiddene", "khali", "off maadu", "nillisu", "off madi",
      "ನಿಲ್ಲಿಸಿ", "ಬಂದ್", "ಹೋಗುತ್ತಿದ್ದೇನೆ", "ಖಾಲಿ", "ಆಫ್ ಮಾಡು", "ನಿಲ್ಲಿಸು"
    ].some(keyword => commandLower.includes(keyword));


    if (isHot || commandLower.includes("cool") || commandLower.includes("cooling")) {
      newTemp = 30;
      newPref = "comfort";
      message = "I understand you are feeling hot. Activating Cooling Mode";
      setpointMsg = "The AC set point is set to 23 degrees Celsius"; 
    } else if (isCold || commandLower.includes("heat") || commandLower.includes("heating")) {
      newTemp = 18;
      newPref = "comfort";
      message = "I understand you are feeling cold. Activating Heating Mode";
      setpointMsg = "The AC set point is set to 25 degrees Celsius";
    } else if (isRainy) {
      newTemp = 24;
      newHumidity = 60; // Update humidity for dehumidification scenario
      newPref = "balanced";
      message = "I understand it is rainy or humid. Activating Dehumidification Mode";
      setpointMsg = "The AC set point is set to 24 degrees Celsius with humidity control";
    } else if (isEco) {
      newPref = "eco";
      message = "Optimizing for Energy Saving";
      setpointMsg = "Optimizing set point for energy saving";
    } else if (isComfort) {
      newPref = "balanced";
      newTemp = 24; 
      message = "Restoring Comfort Settings";
      setpointMsg = "The AC set point is set to 24 degrees Celsius";
    } else if (isOff) {
      newOccupancy = false;
      message = "Simulating Vacancy";
      setpointMsg = "Power saving mode active. Set point is 28 degrees Celsius";
    } else {
      toast({ 
        title: "Unknown Command", 
        description: `Heard: "${command}". Try saying 'I am feeling hot', 'Thumba sheke', or 'Baarish ho rahi hai'`, 
        variant: "destructive" 
      });
      return;
    }

    // Update State
    setManualTemp(newTemp);
    setManualHumidity(newHumidity);
    setPreference(newPref);
    setManualOccupancy(newOccupancy);

    // Force Immediate UI Update
    const newSensors = {
      temperature: newTemp,
      humidity: newHumidity,
      co2: sensors.co2,
      occupancy: newOccupancy ? 1 : 0
    };
    setSensors(newSensors);

    const newDecision = getHVACDecision(newSensors);
    // Apply Eco override logic if needed (duplicating logic from useEffect for consistency)
    if (newPref === 'eco' && newDecision.mode === 'Comfort Mode') {
      newDecision.setpoint = 26;
      newDecision.status = 'saving';
      newDecision.reason = 'Eco Preference Active';
    }
    setDecision(newDecision);

    // Feedback
    toast({ title: "Voice Command Recognized", description: `Heard: "${command}". ${message}` });
    speak(`${message}. ${setpointMsg}`);
  };

  const [sensors, setSensors] = useState<IndoorData>(generateIndoorSensorData());
  const [decision, setDecision] = useState<HVACDecision>(getHVACDecision(sensors));
  const [history, setHistory] = useState<Array<{time: string, temperature: number, co2: number}>>([]);
  const { toast } = useToast();

  // Simulation Engine
  useEffect(() => {
    const interval = setInterval(() => {
      let newData: IndoorData;

      if (isManual) {
        // Use manual inputs but add tiny jitter so it feels "live"
        newData = {
          temperature: Number((manualTemp + (Math.random() * 0.2 - 0.1)).toFixed(1)),
          humidity: Math.floor(manualHumidity + (Math.random() * 2 - 1)),
          co2: sensors.co2 + (Math.random() * 10 - 5), // Keep CO2 drifting naturally
          occupancy: manualOccupancy ? 1 : 0
        };
      } else {
        newData = generateIndoorSensorData();
      }

      setSensors(newData);
      
      // Pass preference to decision engine (mocking advanced logic)
      const decisionResult = getHVACDecision(newData);
      if (preference === 'eco' && decisionResult.mode === 'Comfort Mode') {
        decisionResult.setpoint = 26; // Eco overrides comfort setpoint
        decisionResult.status = 'saving';
        decisionResult.reason = 'Eco Preference Active';
      }
      
      setDecision(decisionResult);
      
      setHistory(prev => {
        const newHistory = [...prev, {
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          temperature: newData.temperature,
          co2: newData.co2
        }];
        return newHistory.slice(-10); 
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [isManual, manualTemp, manualHumidity, manualOccupancy, preference]);

  useEffect(() => {
    fetchMockWeather(city).then(setWeather);
  }, [city]);

  const toggleSimulationMode = () => {
    setIsManual(!isManual);
    toast({
      title: isManual ? "Automatic Simulation Active" : "Manual Control Active",
      description: isManual ? "Sensors are now generating random data." : "System is now using your manual inputs.",
    });
  };

  return (
    <div className="space-y-8 p-6 lg:p-12 max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-mono tracking-tight mb-1">Main Dashboard</h1>
          <p className="text-muted-foreground flex items-center gap-2">
            <Activity className="w-4 h-4 text-green-500" />
            Real-time System Monitoring
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-3 w-full md:w-auto">
          <ZoneSelector currentZone={currentZone} onZoneChange={setCurrentZone} />

          <div className="relative flex-1 md:w-48">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="City..." 
              defaultValue={city}
              className="pl-9 bg-background/50 border-primary/20"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  setCity(e.currentTarget.value);
                  toast({
                    title: "Location Updated",
                    description: `Fetching weather data for ${e.currentTarget.value}...`,
                  });
                }
              }}
            />
          </div>

          <Button 
            variant={isManual ? "secondary" : "outline"}
            onClick={toggleSimulationMode}
            className="gap-2 border-primary/20 whitespace-nowrap"
          >
            <RefreshCw className={isManual ? "" : "animate-spin-slow"} />
            {isManual ? "Auto" : "Manual"}
          </Button>
          
          <div className="border-l border-white/10 pl-4">
            <VoiceControl 
              onCommand={handleVoiceCommand} 
              isListening={isListening} 
              setIsListening={setIsListening} 
            />
          </div>
        </div>
      </div>

      {/* Top Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-4 lg:col-span-3">
          <WeatherCard data={weather} loading={!weather} />
        </div>
        <div className="md:col-span-8 lg:col-span-9">
          <HVACPanel decision={decision} />
        </div>
      </div>

      {/* Control & Sensor Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Manual Inputs */}
        <div className={`lg:col-span-3 ${isManual ? "block" : "hidden lg:block opacity-50 pointer-events-none grayscale transition-all duration-500"}`}>
           <ManualOverride 
             temp={manualTemp} setTemp={setManualTemp}
             humidity={manualHumidity} setHumidity={setManualHumidity}
             occupancy={manualOccupancy} setOccupancy={setManualOccupancy}
             preference={preference} setPreference={setPreference}
           />
           {!isManual && <div className="text-center text-xs text-muted-foreground mt-2">(Enable Manual Control to edit)</div>}
        </div>

        {/* Middle: Sensor Readouts - Now condensed to fit AQI */}
        <div className="lg:col-span-6 grid grid-cols-2 gap-4 content-start">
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
              value={Math.round(sensors.co2)} 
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

        {/* Right: Cost Estimator */}
        <div className="lg:col-span-3 space-y-6">
            <CostEstimator 
              isEcoMode={preference === 'eco' || decision.mode.includes('Eco') || decision.mode.includes('Saving')} 
              powerUsageKw={decision.mode.includes('Cooling') ? 3.5 : decision.mode.includes('Heating') ? 4.2 : 0.8} 
            />
            <AirQualityPanel />
        </div>
      </div>
      
      {/* Advanced Features Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <Scheduler />
        </div>
        <div className="lg:col-span-4">
          <MaintenancePanel />
        </div>
      </div>

      {/* Charts */}
      <TrendCharts history={history} />

    </div>
  );
}
