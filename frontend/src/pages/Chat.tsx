import { useEffect, useState } from "react";
import ChatSidebar from "../components/ChatSidebar";
import ChatBubble from "../components/ChatBubble";
import MessageInput from "../components/MessageInput";
import QuickPrompts from "../components/QuickPrompts";
import { sendMessage, getSessions, getSessionMessages } from "../services/api";

type Msg = {
  role: "user" | "assistant";
  text: string;
};

const demoChats: Record<string, Msg[]> = {
  test1: [
    { role: "assistant", text: "Hello! How are you feeling today? 😊" },
    { role: "user", text: "Feeling great and productive!" },
    { role: "assistant", text: "That's amazing! Keep up the positive energy." },
  ],
  test2: [
    { role: "assistant", text: "Hi there. Is something making you anxious?" },
    { role: "user", text: "Yes, I feel nervous about upcoming exams." },
    {
      role: "assistant",
      text: "It's okay to feel that way. Deep breathing and short breaks help.",
    },
  ],
  test3: [
    { role: "assistant", text: "Hello… how are you holding up today?" },
    { role: "user", text: "Feeling a bit sad lately." },
    {
      role: "assistant",
      text: "I'm here with you. Want to share what's been weighing on you?",
    },
  ],
  test4: [
    { role: "assistant", text: "Hey, what's on your mind today?" },
    { role: "user", text: "I'm irritated. Everything feels frustrating." },
    {
      role: "assistant",
      text: "That sounds tough. Want help grounding your thoughts?",
    },
  ],
  test5: [
    { role: "assistant", text: "Hi! How's your day going?" },
    { role: "user", text: "Pretty calm and peaceful today." },
    {
      role: "assistant",
      text: "That's wonderful. Keep protecting that calm space!",
    },
  ],
  default: [
    {
      role: "assistant",
      text: "Hello! I'm MindMate 😊 How can I support you today?",
    },
  ],
};

export default function Chat() {
  const [sessions, setSessions] = useState<any[]>([]);
  const [currentSession, setCurrentSession] = useState<number | null>(null);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);

  const email = localStorage.getItem("email")?.toLowerCase() || "";

  // Identify demo user
  const userKey =
    ["test1", "test2", "test3", "test4", "test5"].find((u) =>
      email.includes(u)
    ) || "default";

  // -----------------------------
  // LOAD HARD-CODED CHAT ON FIRST LOAD
  // -----------------------------
  useEffect(() => {
    setMessages(demoChats[userKey]);
    loadSessions();
  }, []);

  async function loadSessions() {
    try {
      const data = await getSessions();
      setSessions(data);

      if (data.length > 0 && !currentSession) {
        selectSession(data[0].id);
      }
    } catch (err) {
      console.log("No sessions yet", err);
    }
  }

  async function selectSession(id: number) {
    setCurrentSession(id);
    const res = await getSessionMessages(id);
    setMessages(
      res.messages.map((m: any) => ({
        role: m.role,
        text: m.text,
      }))
    );
  }

  async function newSession() {
    const res = await sendMessage("Hello", undefined);
    await loadSessions();
    setCurrentSession(res.session_id);

    const history = await getSessionMessages(res.session_id);
    setMessages(history.messages);
  }

  async function handleSend() {
    if (!input.trim()) return;

    if (!currentSession) await newSession();

    const text = input;
    setInput("");

    // Show user message instantly
    setMessages((prev) => [...prev, { role: "user", text }]);
    setThinking(true);

    try {
      const res = await sendMessage(text, currentSession!);
      setMessages((prev) => [...prev, { role: "assistant", text: res.reply }]);
    } finally {
      setThinking(false);
      loadSessions();
    }
  }

  async function quickSend(msg: string) {
    setInput(msg);
    handleSend();
  }

  return (
    <div className="flex h-[calc(100vh-56px)]">
      <ChatSidebar
        sessions={sessions}
        current={currentSession}
        onSelect={selectSession}
        onNew={newSession}
      />

      <div className="flex-1 flex flex-col bg-white border rounded-xl mx-4 mb-4 shadow">
        <QuickPrompts onSelect={quickSend} />

        <div className="flex-1 overflow-y-auto p-6">
          {messages.map((m, i) => (
            <ChatBubble key={i} role={m.role} text={m.text} />
          ))}

          {thinking && (
            <div className="text-gray-500 text-sm animate-pulse">
              MindMate is thinking…
            </div>
          )}
        </div>

        <MessageInput value={input} onChange={setInput} onSend={handleSend} />
      </div>
    </div>
  );
}
