import { useCallback, useEffect, useState } from "react";
import Sidebar from "../components/Sidebar.jsx";
import ChatWindow from "../components/ChatWindow.jsx";
import EmptyState from "../components/EmptyState.jsx";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useSocket } from "../context/SocketContext.jsx";

export default function Chat() {
  const { user } = useAuth();
  const { socket, onlineUsers } = useSocket();

  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [typingFrom, setTypingFrom] = useState(null);
  const [showChatOnMobile, setShowChatOnMobile] = useState(false);

  const loadUsers = useCallback(async () => {
    try {
      const res = await api.get("/users");
      setUsers(res.data.users);
    } catch (err) {
      console.error("Failed to load contacts", err);
    } finally {
      setLoadingUsers(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  // Load message history whenever a new contact is selected
  useEffect(() => {
    if (!selectedUser) return;
    api
      .get(`/messages/${selectedUser.id}`)
      .then((res) => setMessages(res.data.messages))
      .catch((err) => console.error("Failed to load messages", err));
  }, [selectedUser]);

  // Listen for incoming real-time messages
  useEffect(() => {
    if (!socket) return;

    const handleNewMessage = (message) => {
      if (selectedUser && message.sender === selectedUser.id) {
        setMessages((prev) => [...prev, message]);
      }
      // Refresh the sidebar so previews/unread counts stay current
      loadUsers();
    };

    const handleTyping = ({ senderId }) => {
      if (selectedUser && senderId === selectedUser.id) setTypingFrom(senderId);
    };
    const handleStopTyping = ({ senderId }) => {
      if (selectedUser && senderId === selectedUser.id) setTypingFrom(null);
    };

    socket.on("newMessage", handleNewMessage);
    socket.on("typing", handleTyping);
    socket.on("stopTyping", handleStopTyping);

    return () => {
      socket.off("newMessage", handleNewMessage);
      socket.off("typing", handleTyping);
      socket.off("stopTyping", handleStopTyping);
    };
  }, [socket, selectedUser, loadUsers]);

  const handleSelectUser = (u) => {
    setSelectedUser(u);
    setTypingFrom(null);
    setShowChatOnMobile(true);
  };

  const handleSend = async ({ text, image }) => {
    if (!selectedUser) return;
    try {
      const res = await api.post(`/messages/send/${selectedUser.id}`, {
        text,
        image,
      });
      setMessages((prev) => [...prev, res.data.message]);
      loadUsers();
    } catch (err) {
      console.error("Failed to send message", err);
    }
  };

  const handleTyping = () => {
    if (!selectedUser || !socket) return;
    socket.emit("typing", { receiverId: selectedUser.id, senderId: user.id });
  };

  const handleStopTyping = () => {
    if (!selectedUser || !socket) return;
    socket.emit("stopTyping", { receiverId: selectedUser.id, senderId: user.id });
  };

  return (
    <div className="h-screen w-screen flex overflow-hidden bg-app">
      <div className={`${showChatOnMobile ? "hidden" : "flex"} sm:flex h-full`}>
        <Sidebar
          users={users}
          selectedUser={selectedUser}
          onSelectUser={handleSelectUser}
          onlineUsers={onlineUsers}
          loading={loadingUsers}
        />
      </div>

      <div className={`${showChatOnMobile ? "flex" : "hidden"} sm:flex flex-1 h-full min-w-0`}>
        {selectedUser ? (
          <ChatWindow
            selectedUser={selectedUser}
            messages={messages}
            myId={user.id}
            isOnline={onlineUsers.includes(selectedUser.id)}
            isTyping={typingFrom === selectedUser.id}
            onSend={handleSend}
            onTyping={handleTyping}
            onStopTyping={handleStopTyping}
            onBack={() => setShowChatOnMobile(false)}
          />
        ) : (
          <EmptyState />
        )}
      </div>
    </div>
  );
}
