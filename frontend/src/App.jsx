
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import "./App.css";

function createChat() {
  return {
    id: crypto.randomUUID(),
    title: "New Chat",
    messages: []
  };
}

function App() {
  const [initialChat] = useState(createChat);
  const [chats, setChats] = useState([initialChat]);
  const [activeChatId, setActiveChatId] = useState(
    initialChat.id
  );
  const [loading, setLoading] = useState(false);

  const activeChat = chats.find(
    (chat) => chat.id === activeChatId
  );

  const handleNewChat = () => {
    const newChat = createChat();

    setChats((previous) => [...previous, newChat]);
    setActiveChatId(newChat.id);
  };

  const handleSendMessage = async (message) => {
    if (!activeChat || loading) return;

    const chatId = activeChat.id;

    const userMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: message
    };

    setChats((previous) =>
      previous.map((chat) =>
        chat.id === chatId
          ? {
              ...chat,
              title:
                chat.messages.length === 0
                  ? message.slice(0, 30)
                  : chat.title,
              messages: [...chat.messages, userMessage]
            }
          : chat
      )
    );

    setLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/chat`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            conversationId: chatId,
            message: message
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "API request failed");
      }

      const aiMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.message
      };

      setChats((previous) =>
        previous.map((chat) =>
          chat.id === chatId
            ? {
                ...chat,
                messages: [...chat.messages, aiMessage]
              }
            : chat
        )
      );

    } catch (error) {
      setChats((previous) =>
        previous.map((chat) =>
          chat.id === chatId
            ? {
                ...chat,
                messages: [
                  ...chat.messages,
                  {
                    id: crypto.randomUUID(),
                    role: "assistant",
                    content: `Error: ${error.message}`
                  }
                ]
              }
            : chat
        )
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <Sidebar
        chats={chats}
        activeChatId={activeChatId}
        onNewChat={handleNewChat}
        onSelectChat={setActiveChatId}
      />

      <ChatWindow
        chat={activeChat}
        onSend={handleSendMessage}
        loading={loading}
      />
    </div>
  );
}

export default App;
