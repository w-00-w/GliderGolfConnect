import ConversationCard from '../ConversationCard'

export default function ConversationCardExample() {
  return (
    <div className="p-4 space-y-3 max-w-2xl mx-auto">
      <ConversationCard
        id="1"
        name="Mike Johnson"
        lastMessage="See you at the field tomorrow!"
        timestamp={new Date(Date.now() - 3600000)}
        unreadCount={2}
        onClick={() => console.log('Conversation clicked')}
      />
      <ConversationCard
        id="2"
        name="Emma Davis"
        lastMessage="Thanks for the tips on thermals yesterday"
        timestamp={new Date(Date.now() - 86400000)}
        onClick={() => console.log('Conversation clicked')}
      />
    </div>
  )
}
