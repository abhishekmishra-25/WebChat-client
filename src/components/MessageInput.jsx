import { useRef, useState } from "react";
import { Paperclip, Send, Smile, X } from "lucide-react";

export default function MessageInput({ onSend, onTyping, onStopTyping }) {
  const [text, setText] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const typingTimeout = useRef(null);
  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    setText(e.target.value);
    onTyping?.();
    clearTimeout(typingTimeout.current);
    typingTimeout.current = setTimeout(() => onStopTyping?.(), 1200);
  };

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim() && !imagePreview) return;
    onSend({ text: text.trim(), image: imagePreview });
    setText("");
    setImagePreview("");
    onStopTyping?.();
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="border-t border-border bg-surface px-4 sm:px-6 py-3">
      {imagePreview && (
        <div className="relative inline-block mb-2">
          <img
            src={imagePreview}
            alt="preview"
            className="h-20 w-20 object-cover rounded-lg border border-border"
          />
          <button
            onClick={() => setImagePreview("")}
            className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-ink text-white flex items-center justify-center"
          >
            <X size={12} />
          </button>
        </div>
      )}
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFile}
          className="hidden"
          id="chat-file-input"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="h-10 w-10 shrink-0 flex items-center justify-center rounded-full text-ink-muted hover:bg-app hover:text-brand-500 transition"
          title="Attach image"
        >
          <Paperclip size={19} />
        </button>

        <div className="flex-1 relative">
          <input
            value={text}
            onChange={handleChange}
            placeholder="Type a message..."
            className="w-full pl-4 pr-10 py-2.5 rounded-xl2 bg-app border border-transparent text-sm text-ink placeholder:text-ink-soft focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:bg-surface focus:border-border transition"
          />
          <button
            type="button"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-soft hover:text-brand-500 transition"
            title="Emoji"
          >
            <Smile size={18} />
          </button>
        </div>

        <button
          type="submit"
          disabled={!text.trim() && !imagePreview}
          className="h-10 w-10 shrink-0 flex items-center justify-center rounded-full bg-brand-500 text-white hover:bg-brand-600 disabled:opacity-40 disabled:cursor-not-allowed transition shadow-bubble"
          title="Send"
        >
          <Send size={17} />
        </button>
      </form>
    </div>
  );
}
