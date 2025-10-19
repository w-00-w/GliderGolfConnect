import { useState } from "react";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import WeatherCard from "@/components/WeatherCard";
import HourlyForecast from "@/components/HourlyForecast";
import BottomNav from "@/components/BottomNav";
import ThemeToggle from "@/components/ThemeToggle";
import { Badge } from "@/components/ui/badge";

// TODO: remove mock data
const mockWeatherData = {
  location: "Boulder Municipal Airport",
  temperature: 72,
  condition: "Partly Cloudy",
  windSpeed: 8,
  windDirection: "NW",
  humidity: 45,
  visibility: 10,
  pressure: 30.12,
};

const mockHourlyData = [
  { time: "9 AM", temp: 68, condition: "sunny" as const },
  { time: "10 AM", temp: 70, condition: "sunny" as const },
  { time: "11 AM", temp: 72, condition: "sunny" as const },
  { time: "12 PM", temp: 75, condition: "cloudy" as const },
  { time: "1 PM", temp: 76, condition: "cloudy" as const },
  { time: "2 PM", temp: 75, condition: "cloudy" as const },
  { time: "3 PM", temp: 73, condition: "rainy" as const },
  { time: "4 PM", temp: 70, condition: "rainy" as const },
];

const mockMetar = "KBDU 191853Z 31008KT 10SM FEW050 SCT120 22/09 A3012 RMK AO2 SLP201 T02220089";

export default function WeatherPage() {
  const [showMetar, setShowMetar] = useState(false);
  const [lastUpdate] = useState(new Date());

  const handleRefresh = () => {
    console.log("Refreshing weather data...");
    // TODO: Implement actual weather refresh
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 bg-card border-b border-card-border">
        <div className="flex items-center justify-between p-4 max-w-2xl mx-auto">
          <h1 className="text-2xl font-bold">Weather</h1>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleRefresh}
              data-testid="button-refresh-weather"
            >
              <RefreshCw className="h-5 w-5" />
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        <div className="flex items-center justify-between">
          <Badge variant="secondary" className="text-xs">
            Last updated: {lastUpdate.toLocaleTimeString()}
          </Badge>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowMetar(!showMetar)}
            data-testid="button-toggle-metar"
          >
            {showMetar ? "Hide" : "Show"} METAR
          </Button>
        </div>

        <WeatherCard {...mockWeatherData} />

        {showMetar && (
          <div className="bg-muted/50 rounded-lg p-4">
            <h3 className="text-sm font-semibold mb-2">METAR Data</h3>
            <code className="text-xs font-mono block overflow-x-auto" data-testid="text-metar">
              {mockMetar}
            </code>
          </div>
        )}

        <div className="space-y-3">
          <h3 className="text-lg font-semibold">Hourly Forecast</h3>
          <HourlyForecast hours={mockHourlyData} />
        </div>

        <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
          <h3 className="font-semibold text-primary mb-2">Flight Conditions</h3>
          <p className="text-sm">
            Good soaring conditions expected. Light winds from the northwest with good visibility.
            Some cloud cover developing in the afternoon.
          </p>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
