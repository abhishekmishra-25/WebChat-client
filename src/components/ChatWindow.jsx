import { useEffect, useRef } from "react";
import { Phone, Video, MoreVertical, ArrowLeft } from "lucide-react";
import Avatar from "./Avatar.jsx";
import MessageBubble from "./MessageBubble.jsx";
import MessageInput from "./MessageInput.jsx";
import { formatDateDivider, isSameDay } from "../utils/time.js";

export default function ChatWindow({
  selectedUser,
  messages,
  myId,
  isOnline,
  isTyping,
  onSend,
  onTyping,
  onStopTyping,
  onBack,
}) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <div className="flex-1 flex flex-col h-full min-w-0 bg-app">
      {/* Header */}
      <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-surface border-b border-border">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={onBack}
            className="sm:hidden h-8 w-8 flex items-center justify-center rounded-full text-ink-muted hover:bg-app"
          >
            <ArrowLeft size={18} />
          </button>
          <Avatar name={selectedUser.fullName} src={selectedUser.avatar} online={isOnline} size={42} />
          <div className="min-w-0">
            <p className="font-medium text-sm text-ink truncate">
              {selectedUser.fullName}
            </p>
            <p className="text-xs text-ink-muted truncate">
              {isTyping ? (
                <span className="text-brand-500">typing...</span>
              ) : isOnline ? (
                "Online"
              ) : (
                "Offline"
              )}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button className="h-9 w-9 flex items-center justify-center rounded-full text-ink-muted hover:bg-app hover:text-brand-500 transition">
            <Phone size={17} />
          </button>
          <button className="h-9 w-9 flex items-center justify-center rounded-full text-ink-muted hover:bg-app hover:text-brand-500 transition">
            <Video size={17} />
          </button>
          <button className="h-9 w-9 flex items-center justify-center rounded-full text-ink-muted hover:bg-app hover:text-brand-500 transition">
            <MoreVertical size={17} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto scroll-thin px-4 sm:px-8 py-6">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center">
            <Avatar name={selectedUser.fullName} src={selectedUser.avatar} size={64} />
            <p className="font-display font-semibold text-base text-ink mt-3">
              {selectedUser.fullName}
            </p>
            <p className="text-sm text-ink-muted mt-1 max-w-xs">
              This is the beginning of your conversation. Say hi 👋
            </p>
          </div>
        )}

        {messages.map((msg, idx) => {
          const prev = messages[idx - 1];
          const showDivider = !prev || !isSameDay(prev.createdAt, msg.createdAt);
          return (
            <div key={msg._id || idx}>
              {showDivider && (
                <div className="flex items-center justify-center my-4">
                  <span className="text-[11px] font-medium text-ink-muted bg-surface border border-border rounded-full px-3 py-1">
                    {formatDateDivider(msg.createdAt)}
                  </span>
                </div>
              )}
              <MessageBubble message={msg} isOwn={msg.sender === myId} />
            </div>
          );
        })}

        {isTyping && (
          <div className="flex justify-start mb-2.5">
            <div className="bg-bubble-received rounded-xl2 rounded-bl-md px-4 py-3 flex items-center gap-1">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="h-1.5 w-1.5 rounded-full bg-ink-soft animate-typingDot"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      <MessageInput onSend={onSend} onTyping={onTyping} onStopTyping={onStopTyping} />
    </div>
  );
}
