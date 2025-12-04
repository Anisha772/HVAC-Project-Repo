
export interface WeatherData {
  city: string;
  temperature: number;
  humidity: number;
  condition: string;
  icon: string;
}

const CONDITIONS = ['Clear Sky', 'Cloudy', 'Rain', 'Partly Cloudy', 'Stormy'];

export const fetchMockWeather = async (city: string): Promise<WeatherData> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));

  // Deterministic "random" based on city name length to keep it somewhat consistent for demo
  const baseTemp = city.length % 2 === 0 ? 22 : 15;
  const randomOffset = Math.random() * 10 - 5;
  
  return {
    city: city || "Unknown City",
    temperature: Number((baseTemp + randomOffset).toFixed(1)),
    humidity: Math.floor(Math.random() * 40 + 40),
    condition: CONDITIONS[Math.floor(Math.random() * CONDITIONS.length)],
    icon: "cloud" // Simplified icon mapping
  };
};
