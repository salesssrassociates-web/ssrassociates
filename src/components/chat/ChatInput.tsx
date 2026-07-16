// components/chat/ChatInput.tsx
import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ChatInputProps {
  onSend: (text: string) => void;
}

export function ChatInput({ onSend }: ChatInputProps) {
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSend(input.trim());
      setInput("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type your message..."
        className="flex-1 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
      />
      <Button
        type="submit"
        size="icon"
        className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-600 to-orange-500 text-white hover:shadow-lg transition-all"
        disabled={!input.trim()}
      >
        <Send className="h-4 w-4" />
      </Button>
    </form>
  );
}