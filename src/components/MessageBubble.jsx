import { Check, CheckCheck } from "lucide-react";
import { formatBubbleTime } from "../utils/time.js";

export default function MessageBubble({ message, isOwn }) {
  return (
    <div
      className={`flex w-full mb-2.5 animate-fadeInUp ${
        isOwn ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`max-w-[70%] sm:max-w-[60%] px-4 py-2.5 rounded-xl2 text-sm leading-relaxed shadow-soft ${
          isOwn
            ? "bg-bubble-sent text-white rounded-br-md"
            : "bg-bubble-received text-ink rounded-bl-md"
        }`}
      >
        {message.image && (
          <img
            src={message.image}
            alt="attachment"
            className="rounded-lg mb-1.5 max-h-64 object-cover"
          />
        )}
        {message.text && <p className="whitespace-pre-wrap break-words">{message.text}</p>}
        <div
          className={`flex items-center gap-1 mt-1 justify-end ${
            isOwn ? "text-white/70" : "text-ink-soft"
          }`}
        >
          <span className="text-[10px]">{formatBubbleTime(message.createdAt)}</span>
          {isOwn && (message.seen ? <CheckCheck size={13} /> : <Check size={13} />)}
        </div>
      </div>
    </div>
  );
}
