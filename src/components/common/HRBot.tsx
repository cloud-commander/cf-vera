import { useState, useRef, useEffect, useCallback } from "react";
import { MessageCircle, X, Send, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { useSession } from "@/context/SessionContext";
import { useExperience } from "@/context/ExperienceContext";
import { toast } from "sonner";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
  isBlocked?: boolean;
  reported?: boolean;
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: "1",
    text: "Hi there! I'm the Vera HR Assistant. How can I help you today?",
    sender: "bot",
    timestamp: new Date(),
  },
];

export function HRBot() {
  const { isAuthenticated, user } = useSession();
  const { triggerMoment } = useExperience();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const socketRef = useRef<WebSocket | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView?.({ behavior: "smooth" });
  }, []);

  const connectWebSocket = useCallback(() => {
    if (socketRef.current?.readyState === WebSocket.OPEN) return;

    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    let host = window.location.host;

    // In local development, the worker runs on port 8787 while Vite runs on 5173.
    if (host.includes("localhost:5173")) {
      host = "localhost:8787";
    }

    const sessionId = user?.email || "anonymous";
    const wsUrl = `${protocol}//${host}/api/chat?sessionId=${encodeURIComponent(sessionId)}`;

    console.log("Connecting to HR Bot WebSocket:", wsUrl);
    const socket = new WebSocket(wsUrl);

    socket.onopen = () => {
      console.log("HR Bot WebSocket Connected");
    };

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);

      if (data.status === "processing") {
        setIsTyping(true);
        return;
      }

      setIsTyping(false);

      if (data.role === "assistant" || data.content) {
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now().toString(),
            text: data.content,
            sender: "bot",
            timestamp: new Date(),
          },
        ]);
      } else if (data.error) {
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now().toString(),
            text: data.message,
            sender: "bot",
            timestamp: new Date(),
            isBlocked: true,
          },
        ]);
        // Trigger CSO callout on DLP block
        triggerMoment("data-residency");
      }
    };

    socket.onclose = () => {
      console.log("HR Bot WebSocket Closed");
      socketRef.current = null;
    };

    socketRef.current = socket;
  }, [user?.email, triggerMoment]);

  useEffect(() => {
    if (isOpen && !socketRef.current && isAuthenticated) {
      connectWebSocket();
    }
  }, [isOpen, isAuthenticated, connectWebSocket]);

  useEffect(() => {
    return () => {
      if (socketRef.current) {
        socketRef.current.close();
        socketRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!isOpen && socketRef.current) {
      socketRef.current.close();
      socketRef.current = null;
    }
  }, [isOpen]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen, isTyping, scrollToBottom]);

  const handleSendMessage = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (
      !inputValue.trim() ||
      !socketRef.current ||
      socketRef.current.readyState !== WebSocket.OPEN
    ) {
      if (!socketRef.current) connectWebSocket();
      return;
    }

    // Trigger CFO Cost Control callout on first interaction
    if (messages.length === INITIAL_MESSAGES.length) {
      triggerMoment("ai-cost-control");
    }

    const newUserMsg: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, newUserMsg]);
    socketRef.current.send(inputValue);
    setInputValue("");
  };

  const handleReportFalsePositive = (msgId: string) => {
    toast.success("Flagged for review. Our security team will investigate.");
    setMessages((prev) =>
      prev.map((m) => (m.id === msgId ? { ...m, reported: true } : m)),
    );
  };

  if (!isAuthenticated) return null;

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-24 right-6 w-80 md:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 z-50 overflow-hidden flex flex-col"
            style={{ maxHeight: "calc(100vh - 120px)", height: "500px" }}
          >
            {/* Header */}
            <div className="bg-brand-dark p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="h-8 w-8 bg-brand-gold/20 rounded-full flex items-center justify-center border border-brand-gold/30">
                  <Bot className="h-5 w-5 text-brand-gold" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm">
                    Vera Assistant
                  </h3>
                  <div className="flex items-center space-x-1.5">
                    <span className="h-1.5 w-1.5 bg-green-500 rounded-full animate-pulse"></span>
                    <span className="text-slate-400 text-xs">Online</span>
                  </div>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                data-testid="hr-bot-close"
                className="text-slate-400 hover:text-white hover:bg-white/10 rounded-full h-8 w-8"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-brand-gold text-brand-dark rounded-br-none font-medium"
                        : msg.isBlocked
                          ? "bg-red-50 border border-red-200 text-red-700 rounded-bl-none shadow-sm"
                          : "bg-white border border-slate-200 text-slate-600 rounded-bl-none shadow-sm"
                    }`}
                  >
                    {msg.isBlocked && <span className="mr-2">⚠️</span>}
                    {msg.text}
                    {msg.isBlocked && !msg.reported && (
                      <button
                        onClick={() => handleReportFalsePositive(msg.id)}
                        data-testid="hr-bot-report"
                        className="block mt-2 text-[10px] uppercase tracking-wider font-bold text-red-600 hover:text-red-800 underline underline-offset-2"
                      >
                        Report False Positive
                      </button>
                    )}
                    {msg.reported && (
                      <p className="mt-2 text-[10px] italic text-red-400">
                        Flagged for security review
                      </p>
                    )}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start" data-testid="hr-bot-typing">
                  <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-bl-none shadow-sm flex space-x-1 items-center h-8">
                    <div
                      className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"
                      style={{ animationDelay: "0ms" }}
                    ></div>
                    <div
                      className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    ></div>
                    <div
                      className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    ></div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-slate-100">
              <form
                onSubmit={handleSendMessage}
                className="flex items-center space-x-2"
              >
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask a question..."
                  data-testid="hr-bot-input"
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold/50 transition-all"
                />
                <Button
                  type="submit"
                  size="icon"
                  disabled={!inputValue.trim()}
                  data-testid="hr-bot-submit"
                  className="bg-brand-dark hover:bg-brand-dark/90 text-white rounded-full h-9 w-9 flex-shrink-0"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </div>

            <div className="bg-slate-50 px-4 py-2 text-[10px] text-slate-400 text-center border-t border-slate-100">
              Powered by Vera Knowledge Base
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        data-testid="hr-bot-toggle"
        className="fixed bottom-6 right-6 h-14 w-14 bg-brand-dark text-white rounded-full shadow-xl flex items-center justify-center hover:bg-brand-dark/90 transition-colors z-50 border-2 border-brand-gold/20"
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <MessageCircle className="h-6 w-6" />
        )}
      </motion.button>
    </>
  );
}
