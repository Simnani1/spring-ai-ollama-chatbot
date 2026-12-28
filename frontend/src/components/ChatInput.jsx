
import { useState } from "react";

function ChatInput({ onSend, loading }) {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (!message.trim() || loading) return;

    onSend(message.trim());
    setMessage("");
  };

  return (
    <div className="input-wrapper">
      <textarea
        rows="1"
        placeholder="Message My AI..."
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            handleSend();
          }
        }}
      />

      <button
        className="send-btn"
        onClick={handleSend}
        disabled={loading || !message.trim()}
        aria-label="Send message"
      >
        ↑
      </button>
    </div>
  );
}

export default ChatInput;
