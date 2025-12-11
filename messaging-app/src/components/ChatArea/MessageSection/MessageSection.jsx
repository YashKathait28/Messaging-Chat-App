// MessageSection.jsx
import React, { useState, useEffect, useRef } from "react";
import { Smile, Send, MoreVertical, Paperclip } from "lucide-react";

const MessageSection = ({ chat, onSendMessage }) => {
  const [message, setMessage] = useState("");
  const endRef = useRef(null);

  // clear input when switching chat
  useEffect(() => {
    setMessage("");
  }, [chat?.id]);

  // scroll to bottom when messages change
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [chat?.messages?.length]);

  if (!chat) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">
        Select a conversation to start chatting
      </div>
    );
  }

  const handleSend = () => {
    if (!message.trim()) return;
    onSendMessage(message);
    setMessage("");
  };

  return (
    <div className="flex flex-col flex-1">
      {/* Header */}
      <div className="flex justify-between items-center p-4 bg-white shadow-md ">
        <div>
          <p className="font-semibold text-sm">{chat.name}</p>
          <p className="text-xs text-green-500">
            {chat.online ? "Online" : "Offline"}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <MoreVertical className="cursor-pointer" />
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 p-6 pt-8 space-y-3 overflow-y-auto bg-gray-50">
        {chat.messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${
              msg.sender === "me" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-xs rounded-xl shadow-sm px-3 py-2 ${
                msg.sender === "me"
                  ? "bg-purple-500 text-white rounded-br-sm"
                  : "bg-white text-gray-800 rounded-bl-sm shadow-md"
              }`}
            >
              <p className="text-sm">{msg.text}</p>
              {msg.time && (
                <p className="mt-1 text-[10px] text-black-500 opacity-70 text-right">
                  {msg.time}
                </p>
              )}
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* Input */}
      <div className="flex items-center gap-3 p-4 bg-white shadow-inner">
        <Smile className="cursor-pointer" />

        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Type your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border focus:outline-none"
          />
          <Paperclip className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 cursor-pointer" />
        </div>

        <Send className="cursor-pointer" onClick={handleSend} />
      </div>
    </div>
  );
};

export default MessageSection;
