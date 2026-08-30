import { useMemo, useState } from "react";
import { LogOut, Search, MessageCircle, Settings } from "lucide-react";
import Avatar from "./Avatar.jsx";
import { formatListTime } from "../utils/time.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Sidebar({
  users,
  selectedUser,
  onSelectUser,
  onlineUsers,
  loading,
}) {
  const { user, logout } = useAuth();
  const [query, setQuery] = useState("");

  const filteredUsers = useMemo(() => {
    if (!query.trim()) return users;
    const q = query.toLowerCase();
    return users.filter(
      (u) =>
        u.fullName.toLowerCase().includes(q) ||
        u.username.toLowerCase().includes(q)
    );
  }, [users, query]);

  return (
    <aside className="w-full sm:w-[340px] shrink-0 h-full bg-surface border-r border-border flex flex-col">
      {/* Own profile bar */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <div className="flex items-center gap-3 min-w-0">
          <div className="h-9 w-9 rounded-xl2 bg-brand-500 flex items-center justify-center text-white shrink-0">
            <MessageCircle size={18} />
          </div>
          <div className="min-w-0">
            <p className="font-display font-semibold text-sm text-ink truncate">
              Web Chat
            </p>
            <p className="text-xs text-ink-muted truncate">@{user?.username}</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            className="h-9 w-9 flex items-center justify-center rounded-full text-ink-muted hover:bg-app hover:text-ink transition"
            title="Settings"
          >
            <Settings size={17} />
          </button>
          <button
            onClick={logout}
            className="h-9 w-9 flex items-center justify-center rounded-full text-ink-muted hover:bg-accent-coral/10 hover:text-accent-coral transition"
            title="Log out"
          >
            <LogOut size={17} />
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="px-4 pt-4 pb-2">
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-soft"
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search conversations"
            className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-app border border-transparent text-sm text-ink placeholder:text-ink-soft focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:bg-surface focus:border-border transition"
          />
        </div>
      </div>

      {/* Conversation list */}
      <div className="flex-1 overflow-y-auto scroll-thin px-2 pb-4">
        {loading && (
          <div className="flex flex-col gap-2 px-2 pt-2">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-16 rounded-xl bg-app animate-pulse" />
            ))}
          </div>
        )}

        {!loading && filteredUsers.length === 0 && (
          <p className="text-center text-sm text-ink-muted mt-10 px-6">
            No contacts match "{query}".
          </p>
        )}

        {!loading &&
          filteredUsers.map((u) => {
            const isOnline = onlineUsers.includes(u.id);
            const isSelected = selectedUser?.id === u.id;
            return (
              <button
                key={u.id}
                onClick={() => onSelectUser(u)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition relative ${
                  isSelected ? "bg-brand-50" : "hover:bg-app"
                }`}
              >
                {isSelected && (
                  <span className="absolute left-0 top-2 bottom-2 w-1 rounded-full bg-brand-500" />
                )}
                <Avatar name={u.fullName} src={u.avatar} online={isOnline} size={46} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-medium text-sm text-ink truncate">
                      {u.fullName}
                    </p>
                    {u.lastMessageAt && (
                      <span className="text-[11px] text-ink-soft shrink-0">
                        {formatListTime(u.lastMessageAt)}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-2 mt-0.5">
                    <p className="text-xs text-ink-muted truncate">
                      {u.lastMessage || u.bio || "Say hello 👋"}
                    </p>
                    {u.unreadCount > 0 && (
                      <span className="shrink-0 h-5 min-w-[20px] px-1.5 rounded-full bg-brand-500 text-white text-[10px] font-semibold flex items-center justify-center">
                        {u.unreadCount > 9 ? "9+" : u.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
      </div>
    </aside>
  );
}
