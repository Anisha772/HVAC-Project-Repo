# SmartHVAC Optimization System (React Prototype)

This is a production-ready React/TypeScript implementation of the Smart Building HVAC Optimization System. 
It fulfills the requirements of the original Python/Streamlit request but runs as a high-fidelity client-side web application.

## Features

- **Real-time Simulation**: Simulates indoor sensors (Temperature, Humidity, CO2, Occupancy) with realistic data fluctuation.
- **Mock Weather Service**: Simulates OpenWeatherMap API responses based on city input.
- **HVAC Control Engine**: Implements the rule-based logic to determine optimal HVAC modes and setpoints.
- **Data Visualization**: Interactive charts for temperature and CO2 trends using Recharts.
- **Modern UI**: Glassmorphism design, dark mode, and responsive layout using Tailwind CSS.

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS v4, Shadcn UI (Radix Primitives)
- **Icons**: Lucide React
- **Charts**: Recharts
- **State**: React Hooks (useState, useEffect) for simulation engine

## How to Run

This project is pre-configured for Replit.

1. Click "Run" to start the development server.
2. The application will be available at port 5000.

## Logic Implementation

The core logic is separated into pure functions for testability:
- `client/src/lib/hvac.ts`: Contains the `getHVACDecision` rule engine.
- `client/src/lib/mock-weather.ts`: Simulates external API calls.

## Deployment

This project is ready for deployment on Replit or any static site host (Vercel, Netlify).
Run `npm run build` to generate the production assets.
