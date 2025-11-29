"use client";

import { useEffect, useState } from "react";
import io from "socket.io-client";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

let socket;

export default function ChatPage() {
  const [message, setMessage] = useState("");
  const [allMessages, setAllMessages] = useState([]);
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    // 1. Agar user login nahi hai to wapas bhejo
    if (status === "unauthenticated") {
      router.push("/login");
    }

    // 2. Socket Initialize karo
    socketInitializer();

    // 3. Purane messages DB se lao
    fetchMessages();

    return () => {
        if(socket) socket.disconnect();
    }
  }, [status]);

  const socketInitializer = async () => {
    // Server se connect karo
    socket = io();

    // Jab server se naya message aye
    socket.on("receive-message", (data) => {
      setAllMessages((prev) => [...prev, data]);
    });
  };

  const fetchMessages = async () => {
    const res = await fetch("/api/messages");
    const data = await res.json();
    setAllMessages(data);
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!message) return;

    const messageData = {
      sender: session?.user?.name || "Anonymous",
      content: message,
    };

    // 1. Socket k zariye sabko dikhao (Real-time)
    socket.emit("send-message", messageData);

    // 2. Database mein save karo (Future k liye)
    await fetch("/api/messages", {
      method: "POST",
      body: JSON.stringify(messageData),
    });

    setMessage(""); // Input khali karo
  };

  if (status === "loading") return <p>Loading...</p>;

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-green-600 text-white p-4 shadow-md">
        <h1 className="text-xl font-bold">WhatsApp Lite</h1>
        <p className="text-sm">Logged in as: {session?.user?.name}</p>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {allMessages.map((msg, index) => (
          <div
            key={index}
            className={`p-3 rounded-lg max-w-xs w-fit shadow-sm ${
              msg.sender === session?.user?.name
                ? "bg-green-200 ml-auto text-right" // Apna msg right pe
                : "bg-white text-left" // Dusre ka msg left pe
            }`}
          >
            <p className="text-xs text-gray-500 font-bold">{msg.sender}</p>
            <p className="text-gray-800">{msg.content}</p>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <form onSubmit={sendMessage} className="p-4 bg-gray-200 flex gap-2">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="flex-1 p-3 rounded-full border border-gray-300 focus:outline-none"
          placeholder="Type a message..."
        />
        <button className="bg-green-600 text-white px-6 py-2 rounded-full font-bold hover:bg-green-700">
          Send
        </button>
      </form>
    </div>
  );
}