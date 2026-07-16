// components/chat/ChatMessage.tsx
import { motion } from "framer-motion";
import { Bot, User } from "lucide-react";
import { format } from "date-fns";

interface ChatMessageProps {
  message: {
    id: string;
    type: "user" | "bot";
    content: string;
    timestamp: Date;
  };
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isBot = message.type === "bot";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex items-start gap-3 ${isBot ? "" : "flex-row-reverse"}`}
    >
      {/* Avatar */}
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
          isBot ? "bg-blue-100 text-blue-600" : "bg-orange-100 text-orange-600"
        }`}
      >
        {isBot ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
      </div>

      {/* Message Content */}
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-2.5 shadow-sm ${
          isBot
            ? "bg-white text-gray-800"
            : "bg-gradient-to-r from-blue-600 to-orange-500 text-white"
        }`}
      >
        <div className="whitespace-pre-wrap text-sm leading-relaxed">
          {message.content}
        </div>
        <div
          className={`mt-1 text-[10px] ${
            isBot ? "text-gray-400" : "text-white/70"
          }`}
        >
          {format(message.timestamp, "hh:mm a")}
        </div>
      </div>
    </motion.div>
  );
}