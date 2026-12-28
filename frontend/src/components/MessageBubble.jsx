
function MessageBubble({ message }) {
  const isUser = message.role === "user";

  return (
    <div className={`message-row ${isUser ? "user-row" : "ai-row"}`}>
      {!isUser && <div className="ai-avatar">AI</div>}

      <div className={`message-content ${isUser ? "user-message" : "ai-message"}`}>
        {message.content}
      </div>
    </div>
  );
}

export default MessageBubble;
