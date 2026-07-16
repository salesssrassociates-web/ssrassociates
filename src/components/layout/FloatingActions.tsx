// components/FloatingActions.tsx
"use client";

import { Phone, Bot } from "lucide-react";
import { site, telLink, whatsappLink } from "@/data/site";
import { useChatbot } from "@/components/chat/ChatbotContext";

export function FloatingActions() {
  const { toggleChatbot } = useChatbot();

  const handlePhoneClick = () => {
    const phoneNumber = site.phones[0];
    const telUrl = telLink(phoneNumber);
    window.location.href = telUrl;
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-3">
      {/* 1. Chatbot Button - TOP */}
      <button
        onClick={toggleChatbot}
        aria-label="Open Chatbot"
        className="group relative grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-blue-600 to-orange-500 text-white shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-2xl active:scale-95"
      >
        <Bot className="h-6 w-6 transition-transform duration-300 group-hover:rotate-12" />
        
        {/* Online Status Indicator */}
        <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-green-500 border-2 border-white"></span>
        </span>
        
        {/* Tooltip */}
        <span className="absolute right-full mr-3 whitespace-nowrap rounded-lg bg-gray-900 px-3 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none">
          Chat with SSR Assistant
        </span>
      </button>
      
      {/* 2. WhatsApp Button - MIDDLE */}
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group relative grid h-14 w-14 place-items-center rounded-full text-white shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-2xl active:scale-95"
        style={{ backgroundColor: "#25D366" }}
      >
        <svg viewBox="0 0 32 32" className="h-7 w-7 fill-current transition-transform duration-300 group-hover:rotate-12" aria-hidden="true">
          <path d="M19.11 17.28c-.27-.14-1.6-.79-1.84-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.31.2-.58.07-.27-.14-1.14-.42-2.17-1.34-.8-.72-1.34-1.6-1.5-1.87-.16-.27-.02-.42.12-.55.12-.12.27-.31.4-.47.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.47-.07-.14-.61-1.47-.84-2.02-.22-.53-.45-.46-.61-.47l-.52-.01c-.18 0-.47.07-.72.34-.25.27-.94.92-.94 2.24 0 1.32.96 2.6 1.1 2.78.14.18 1.9 2.9 4.6 4.06.64.28 1.14.44 1.53.57.64.2 1.22.17 1.68.1.51-.08 1.6-.65 1.83-1.28.23-.63.23-1.17.16-1.28-.06-.12-.24-.19-.51-.33zM16 3C8.82 3 3 8.82 3 16c0 2.35.63 4.55 1.72 6.45L3 29l6.72-1.77A12.94 12.94 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3z" />
        </svg>
        
        {/* Tooltip */}
        <span className="absolute right-full mr-3 whitespace-nowrap rounded-lg bg-gray-900 px-3 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none">
          WhatsApp Us
        </span>
      </a>

      {/* 3. Phone/Call Button - BOTTOM */}
      <button
        onClick={handlePhoneClick}
        aria-label="Call us"
        className="group relative grid h-14 w-14 place-items-center rounded-full bg-accent text-accent-foreground shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-2xl active:scale-95"
      >
        <Phone className="h-6 w-6 transition-transform duration-300 group-hover:rotate-12" />
        
        {/* Tooltip */}
        <span className="absolute right-full mr-3 whitespace-nowrap rounded-lg bg-gray-900 px-3 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none">
          Call Us
        </span>
      </button>
    </div>
  );
}