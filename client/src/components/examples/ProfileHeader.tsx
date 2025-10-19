import ProfileHeader from '../ProfileHeader'

export default function ProfileHeaderExample() {
  return (
    <div className="p-4 max-w-2xl mx-auto">
      <ProfileHeader
        name="Sarah Mitchell"
        bio="Passionate about soaring and cross-country flights"
        location="Boulder, Colorado"
        certifications={["PPL-G", "Cross-Country", "Aerobatics"]}
        flightHours={450}
        gliderType="ASW 28"
        isOwnProfile={true}
        onEdit={() => console.log('Edit profile clicked')}
      />
    </div>
  )
}
