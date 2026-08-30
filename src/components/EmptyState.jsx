import { MessageCircle } from "lucide-react";

export default function EmptyState() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-app px-6 text-center">
      <div className="h-16 w-16 rounded-2xl bg-brand-50 flex items-center justify-center mb-5">
        <MessageCircle size={28} className="text-brand-500" />
      </div>
      <h3 className="font-display font-semibold text-lg text-ink mb-1.5">
        Select a conversation
      </h3>
      <p className="text-sm text-ink-muted max-w-xs">
        Choose someone from your contacts to start chatting, or search for a
        name in the sidebar.
      </p>
    </div>
  );
}
