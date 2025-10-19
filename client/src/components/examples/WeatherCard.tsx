import WeatherCard from '../WeatherCard'

export default function WeatherCardExample() {
  return (
    <div className="p-4 max-w-2xl mx-auto">
      <WeatherCard
        location="Boulder Municipal Airport"
        temperature={72}
        condition="Partly Cloudy"
        windSpeed={8}
        windDirection="NW"
        humidity={45}
        visibility={10}
        pressure={30.12}
      />
    </div>
  )
}
