
export interface IndoorData {
  temperature: number;
  humidity: number;
  co2: number;
  occupancy: number;
}

export interface HVACDecision {
  mode: string;
  setpoint: number | string;
  status: 'optimal' | 'warning' | 'saving';
  reason: string;
}

export const generateIndoorSensorData = (): IndoorData => {
  return {
    temperature: Number((Math.random() * (30 - 20) + 20).toFixed(1)), // 20-30°C
    humidity: Math.floor(Math.random() * (70 - 30) + 30), // 30-70%
    co2: Math.floor(Math.random() * (1500 - 400) + 400), // 400-1500 ppm
    occupancy: Math.random() > 0.5 ? 1 : 0, // 0 or 1
  };
};

export const getHVACDecision = (data: IndoorData): HVACDecision => {
  const { temperature, co2, occupancy } = data;

  if (temperature > 27) {
    return {
      mode: "Cooling Mode",
      setpoint: 23,
      status: "warning",
      reason: "High indoor temperature detected"
    };
  }

  if (temperature < 20) {
    return {
      mode: "Heating Mode",
      setpoint: 25,
      status: "warning",
      reason: "Low indoor temperature detected"
    };
  }

  if (co2 > 1000) {
    return {
      mode: "Ventilation Mode",
      setpoint: temperature, // Maintain current
      status: "warning",
      reason: "High CO2 levels detected"
    };
  }

  if (occupancy === 0) {
    return {
      mode: "Power Saving Mode",
      setpoint: 28,
      status: "saving",
      reason: "No occupancy detected"
    };
  }

  return {
    mode: "Comfort Mode",
    setpoint: "24-25",
    status: "optimal",
    reason: "Conditions are within optimal range"
  };
};
