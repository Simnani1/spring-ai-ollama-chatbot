
import { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";
import ChatInput from "./ChatInput";

function ChatWindow({ chat, onSend, loading }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat?.messages, loading]);

  if (!chat) return null;

  return (
    <main className="chat-window">
      <header className="top-bar">
        <span>My AI Assistant</span>
        <span className="model-name">Llama 3.2</span>
      </header>

      <section className="messages-area">
        {chat.messages.length === 0 ? (
          <div className="welcome-screen">
            <h1>How can I help you today?</h1>
            <p>Ask me anything. Let's start a conversation.</p>
          </div>
        ) : (
          chat.messages.map((message, index) => (
            <MessageBubble key={message.id || index} message={message} />
          ))
        )}

        {loading && (
          <div className="message-row ai-row">
            <div className="ai-avatar">AI</div>
            <div className="message-content ai-message">
              <span className="typing-indicator">AI is thinking...</span>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </section>

      <footer className="chat-footer">
        <ChatInput onSend={onSend} loading={loading} />
        <p>AI can make mistakes. Check important information.</p>
      </footer>
    </main>
  );
}

export default ChatWindow;
