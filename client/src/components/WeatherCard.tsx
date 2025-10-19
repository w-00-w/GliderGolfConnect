import { Card } from "@/components/ui/card";
import { Cloud, Wind, Droplets, Eye, TrendingUp } from "lucide-react";

interface WeatherCardProps {
  location: string;
  temperature: number;
  condition: string;
  windSpeed: number;
  windDirection: string;
  humidity: number;
  visibility: number;
  pressure: number;
}

export default function WeatherCard({
  location,
  temperature,
  condition,
  windSpeed,
  windDirection,
  humidity,
  visibility,
  pressure,
}: WeatherCardProps) {
  return (
    <Card className="p-6">
      <div className="mb-4">
        <h3 className="text-lg font-semibold mb-1" data-testid="text-weather-location">
          {location}
        </h3>
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-bold" data-testid="text-temperature">
            {temperature}°F
          </span>
          <span className="text-muted-foreground" data-testid="text-condition">
            {condition}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-center gap-2">
          <Wind className="h-5 w-5 text-muted-foreground" />
          <div>
            <div className="text-sm font-medium" data-testid="text-wind">
              {windSpeed} mph {windDirection}
            </div>
            <div className="text-xs text-muted-foreground">Wind</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Droplets className="h-5 w-5 text-muted-foreground" />
          <div>
            <div className="text-sm font-medium" data-testid="text-humidity">
              {humidity}%
            </div>
            <div className="text-xs text-muted-foreground">Humidity</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Eye className="h-5 w-5 text-muted-foreground" />
          <div>
            <div className="text-sm font-medium" data-testid="text-visibility">
              {visibility} mi
            </div>
            <div className="text-xs text-muted-foreground">Visibility</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-muted-foreground" />
          <div>
            <div className="text-sm font-medium" data-testid="text-pressure">
              {pressure} inHg
            </div>
            <div className="text-xs text-muted-foreground">Pressure</div>
          </div>
        </div>
      </div>
    </Card>
  );
}
