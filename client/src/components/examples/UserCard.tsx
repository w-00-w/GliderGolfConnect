import UserCard from '../UserCard'

export default function UserCardExample() {
  return (
    <div className="p-4 space-y-3 max-w-2xl mx-auto">
      <UserCard
        id="1"
        name="Alex Thompson"
        location="Denver, CO"
        flightHours={320}
        certifications={["PPL-G", "Cross-Country"]}
        onMessage={() => console.log('Message clicked')}
        onViewProfile={() => console.log('Profile clicked')}
      />
      <UserCard
        id="2"
        name="Lisa Chen"
        location="Salt Lake City, UT"
        flightHours={580}
        certifications={["PPL-G", "Instructor", "Aerobatics"]}
        onMessage={() => console.log('Message clicked')}
        onViewProfile={() => console.log('Profile clicked')}
      />
    </div>
  )
}
