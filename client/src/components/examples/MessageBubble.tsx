import MessageBubble from '../MessageBubble'

export default function MessageBubbleExample() {
  return (
    <div className="p-4 space-y-4 max-w-2xl mx-auto bg-background">
      <MessageBubble
        content="Hey! Did you see the weather forecast for tomorrow? Looks like great soaring conditions!"
        timestamp={new Date(Date.now() - 3600000)}
        isSent={false}
        senderName="Mike"
        senderAvatar=""
      />
      <MessageBubble
        content="Yes! I'm planning to fly early morning. Want to join?"
        timestamp={new Date(Date.now() - 1800000)}
        isSent={true}
      />
      <MessageBubble
        content="Absolutely! I'll be at the field by 8 AM. See you there!"
        timestamp={new Date()}
        isSent={false}
        senderName="Mike"
        senderAvatar=""
      />
    </div>
  )
}
