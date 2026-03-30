import messageData from './messages.json';

function Dashboard() {
  return (
    <div>
      {messageData.map((msg) => (
        <p key={msg.id}>{msg.text}</p>
      ))}
    </div>
  );
}