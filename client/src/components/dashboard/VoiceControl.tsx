
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Mic, MicOff, Languages } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface VoiceControlProps {
  onCommand: (command: string) => void;
  isListening: boolean;
  setIsListening: (val: boolean) => void;
}

export function VoiceControl({ onCommand, isListening, setIsListening }: VoiceControlProps) {
  const { toast } = useToast();
  const recognitionRef = useRef<any>(null);
  const [language, setLanguage] = useState<string>('en-US');

  const languages = [
    { code: 'en-US', label: 'English' },
    { code: 'hi-IN', label: 'Hindi' },
    { code: 'kn-IN', label: 'Kannada' },
  ];

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      // Dynamic language setting happens in start() or before start
    } else {
      console.warn("Web Speech API not supported");
    }
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      toast({
        title: "Not Supported",
        description: "Voice recognition is not supported in this browser.",
        variant: "destructive",
      });
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current.lang = language;
        
        recognitionRef.current.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript.toLowerCase();
          console.log("Voice command received:", transcript);
          onCommand(transcript);
          setIsListening(false);
        };

        recognitionRef.current.onerror = (event: any) => {
          console.error("Speech recognition error", event.error);
          setIsListening(false);
          // Only show error toast if it's not a simple 'no-speech' or aborted error which can be annoying
          if (event.error !== 'no-speech' && event.error !== 'aborted') {
             toast({
              title: "Voice Command Failed",
              description: "Could not understand. Please try again.",
              variant: "destructive",
            });
          }
        };

        recognitionRef.current.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current.start();
        setIsListening(true);
        
        const langLabel = languages.find(l => l.code === language)?.label;
        toast({
          title: `Listening in ${langLabel}...`,
          description: "Speak naturally (e.g., 'I am feeling too hot' or 'Bahut garmi hai')",
        });
      } catch (error) {
        console.error("Failed to start speech recognition", error);
        setIsListening(false);
      }
    }
  };

  return (
    <div className="flex items-center gap-2">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full opacity-70 hover:opacity-100">
            <Languages className="w-4 h-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {languages.map((lang) => (
            <DropdownMenuItem 
              key={lang.code} 
              onClick={() => setLanguage(lang.code)}
              className={cn(language === lang.code && "bg-primary/10 font-bold")}
            >
              {lang.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <Button
        variant={isListening ? "destructive" : "outline"}
        size="icon"
        className={cn(
          "rounded-full w-12 h-12 shadow-lg transition-all duration-300",
          isListening ? "animate-pulse ring-4 ring-destructive/30" : "hover:bg-primary/10 hover:text-primary border-primary/20"
        )}
        onClick={toggleListening}
        title={`Voice Control (${languages.find(l => l.code === language)?.label})`}
      >
        {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
      </Button>
    </div>
  );
}
