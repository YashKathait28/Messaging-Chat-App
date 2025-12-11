// ChatListSection.jsx
import React, { useState, useMemo } from "react";
import { Bell } from "lucide-react";

const ChatListSection = ({ chats, activeChatId, onSelectChat }) => {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return chats;
    return chats.filter((c) => c.name.toLowerCase().includes(q));
  }, [chats, query]);

  return (
    <div className="w-1/3 bg-gray-50 flex flex-col">
      {/* Search + bell */}
      <div className="flex items-center justify-between p-4 bg-white shadow-sm gap-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          type="text"
          placeholder="Search your chat..."
          className="flex-1 p-2 rounded focus:outline-none text-sm"
        />
        <Bell className="ml-4 w-5 h-5 text-gray-700 cursor-pointer hover:text-black" />
      </div>

      {/* Chat list */}
      <ul className="p-3 space-y-2 overflow-y-auto">
        {filtered.length === 0 ? (
          <li className="text-sm text-gray-400 p-4">No results</li>
        ) : (
          filtered.map((chat) => (
            <li key={chat.id}>
              <button
                onClick={() => onSelectChat(chat.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl cursor-pointer text-left transition-all duration-200 ${
                  activeChatId === chat.id
                    ? "bg-purple-100 shadow-sm"
                    : "hover:bg-gray-100"
                }`}
              >
                {/* Avatar */}
                <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center text-xs font-medium relative">
                  {chat.name.charAt(0)}
                  {chat.online && (
                    <span className="absolute -right-0.5 -bottom-0.5 w-3 h-3 bg-green-400 border-2 border-gray-50 rounded-full"></span>
                  )}
                </div>

                {/* Name + last message */}
                <div className="flex-1">
                  <p className="text-sm font-semibold">{chat.name}</p>
                  <p className="text-xs text-gray-500 truncate">
                    {chat.lastMessage}
                  </p>
                </div>

                {/* Time */}
                <div className="text-[11px] text-gray-400">{chat.time}</div>
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default ChatListSection;
