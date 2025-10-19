import HourlyForecast from '../HourlyForecast'

export default function HourlyForecastExample() {
  const mockHours = [
    { time: "9 AM", temp: 68, condition: "sunny" as const },
    { time: "10 AM", temp: 70, condition: "sunny" as const },
    { time: "11 AM", temp: 72, condition: "sunny" as const },
    { time: "12 PM", temp: 75, condition: "cloudy" as const },
    { time: "1 PM", temp: 76, condition: "cloudy" as const },
    { time: "2 PM", temp: 75, condition: "cloudy" as const },
    { time: "3 PM", temp: 73, condition: "rainy" as const },
  ];

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <HourlyForecast hours={mockHours} />
    </div>
  )
}
