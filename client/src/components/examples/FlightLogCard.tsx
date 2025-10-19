import FlightLogCard from '../FlightLogCard'

export default function FlightLogCardExample() {
  return (
    <div className="p-4 space-y-3 max-w-2xl mx-auto">
      <FlightLogCard
        id="1"
        date={new Date(2025, 9, 15)}
        duration={145}
        location="Boulder Municipal Airport"
        gliderType="ASW 28"
        notes="Great thermal conditions today. Reached 12,000 ft and had a smooth cross-country flight to the ridge."
        onClick={() => console.log('Flight log clicked')}
      />
      <FlightLogCard
        id="2"
        date={new Date(2025, 9, 12)}
        duration={90}
        location="Gliderport West"
        gliderType="ASW 28"
        notes="Morning flight, light winds."
      />
    </div>
  )
}
