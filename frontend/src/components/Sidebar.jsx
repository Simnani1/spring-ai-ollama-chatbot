
function Sidebar({ chats, activeChatId, onNewChat, onSelectChat }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>My AI</h2>
      </div>

      <button className="new-chat-btn" onClick={onNewChat}>
        <span>＋</span> New Chat
      </button>

      <p className="sidebar-label">Your conversations</p>

      <div className="chat-list">
        {chats.map((chat) => (
          <button
            key={chat.id}
            className={`chat-history-item ${
              activeChatId === chat.id ? "active" : ""
            }`}
            onClick={() => onSelectChat(chat.id)}
          >
            <span>▤</span>
            <span className="chat-title">{chat.title}</span>
          </button>
        ))}
      </div>

      <div className="sidebar-footer">
        <span>AI Chatbot</span>
        <small>Powered by Ollama</small>
      </div>
    </aside>
  );
}

export default Sidebar;
