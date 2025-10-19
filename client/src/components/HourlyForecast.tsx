import { Cloud, CloudRain, Sun } from "lucide-react";

interface HourlyForecastProps {
  hours: Array<{
    time: string;
    temp: number;
    condition: "sunny" | "cloudy" | "rainy";
  }>;
}

const conditionIcons = {
  sunny: Sun,
  cloudy: Cloud,
  rainy: CloudRain,
};

export default function HourlyForecast({ hours }: HourlyForecastProps) {
  return (
    <div className="overflow-x-auto pb-2">
      <div className="flex gap-4 min-w-max">
        {hours.map((hour, index) => {
          const Icon = conditionIcons[hour.condition];
          return (
            <div
              key={index}
              className="flex flex-col items-center gap-2 p-3 bg-muted/50 rounded-lg min-w-16"
              data-testid="card-hourly-forecast"
            >
              <span className="text-xs text-muted-foreground font-medium">
                {hour.time}
              </span>
              <Icon className="h-6 w-6 text-primary" />
              <span className="text-sm font-semibold">{hour.temp}°</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
