import ChatListSection from "./ChatSection/ChatListSection";
import MessageSection from "./MessageSection/MessageSection";
import {useState, useEffect} from "react";

const STORAGE_KEY = "chat_app_data_v1";

const initialChats = [
  {
    id: 1,
    name: "Alice Johnson",
    lastMessage: "Did you check the new design?",
    time: "10:30 AM",
    online: true,
    messages: [
      { sender: "other", text: "Hey Yash, are you online?", time: "10:20 AM" },
      { sender: "me", text: "Yes, working on the UI right now.", time: "10:22 AM" },
      { sender: "other", text: "Nice! Sidebar is looking clean.", time: "10:25 AM" },
    ],
  },
  {
    id: 2,
    name: "Bob Smith",
    lastMessage: "Meeting moved to 4 PM",
    time: "9:45 AM",
    online: false,
    messages: [
      { sender: "other", text: "Don’t forget the meeting today.", time: "9:00 AM" },
      { sender: "me", text: "Yep, I’ll be there.", time: "9:10 AM" },
    ],
  },
  {
    id: 3,
    name: "Emma Wilson",
    lastMessage: "Let’s deploy today",
    time: "Sun",
    online: true,
    messages: [
      { sender: "other", text: "Can we deploy this build today?", time: "Sat" },
      { sender: "me", text: "Give me 30 minutes.", time: "Sat" },
    ],
  },
];

function formatTimeNow() {
  const d = new Date();
  const hours = d.getHours();
  const minutes = d.getMinutes().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  const h12 = hours % 12 === 0 ? 12 : hours % 12;
  return `${h12}:${minutes} ${ampm}`;
}

const RightChatArea = () => {
  // load from localStorage (if exists)
  const loadFromStorage = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return { chats: initialChats, activeChatId: initialChats[0].id };
      }
      const parsed = JSON.parse(raw);
      if (!parsed?.chats || !Array.isArray(parsed.chats)) {
        return { chats: initialChats, activeChatId: initialChats[0].id };
      }
      return {
        chats: parsed.chats,
        activeChatId:
          parsed.activeChatId ??
          parsed.chats[0]?.id ??
          initialChats[0].id,
      };
    } catch (e) {
      console.warn("Failed to read storage, using defaults:", e);
      return { chats: initialChats, activeChatId: initialChats[0].id };
    }
  };

  const { chats: savedChats, activeChatId: savedActive } = loadFromStorage();

  const [chats, setChats] = useState(savedChats);
  const [activeChatId, setActiveChatId] = useState(savedActive);

  // save to localStorage on every change
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ chats, activeChatId })
      );
    } catch (e) {
      console.warn("Failed to save to storage:", e);
    }
  }, [chats, activeChatId]);

  const activeChat =
    chats.find((chat) => chat.id === activeChatId) ?? chats[0];

  const handleSendMessage = (text) => {
    if (!text || !text.trim()) return;

    const trimmed = text.trim();
    const now = formatTimeNow();

    setChats((prev) =>
      prev.map((chat) => {
        if (chat.id !== activeChatId) return chat;

        const updatedMessages = [
          ...chat.messages,
          { sender: "me", text: trimmed, time: now },
        ];

        return {
          ...chat,
          messages: updatedMessages,
          lastMessage: trimmed,
          time: now,
        };
      })
    );
  };

  return (
    <div className="flex flex-1 bg-gray-100 p-6 w-full h-full">
      <div className="flex w-full h-full bg-white rounded-2xl shadow-xl overflow-hidden">
        <ChatListSection
          chats={chats}
          activeChatId={activeChatId}
          onSelectChat={setActiveChatId}
        />
        <MessageSection chat={activeChat} onSendMessage={handleSendMessage} />
      </div>
    </div>
  );
};

export default RightChatArea;
