// components/FloatingActions.tsx
"use client";

import { Phone, Bot } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { site, telLink, whatsappLink } from "@/data/site";
import { useChatbot } from "@/components/chat/ChatbotContext";
import { useState } from "react";

export function FloatingActions() {
  const { toggleChatbot } = useChatbot();
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  // Handle phone click for desktop - copy to clipboard
  const handlePhoneClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Check if on mobile - if yes, let the browser handle it naturally
    const isMobile = /Android|iPhone|iPad|iPod|BlackBerry|Opera Mini|IEMobile/i.test(
      navigator.userAgent
    );

    if (!isMobile) {
      e.preventDefault(); // Only prevent default on desktop
      const phone = site.phones[0].replace(/\D/g, "");
      const formattedNumber = `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`;

      if (navigator.clipboard) {
        navigator.clipboard.writeText(`+91${phone}`)
          .then(() => {
            setToastMessage(`📱 ${formattedNumber} copied to clipboard!`);
            setShowToast(true);
            setTimeout(() => setShowToast(false), 3000);
          })
          .catch(() => {
            setToastMessage(`📞 Call us at ${formattedNumber}`);
            setShowToast(true);
            setTimeout(() => setShowToast(false), 3000);
          });
      } else {
        setToastMessage(`📞 Call us at ${formattedNumber}`);
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
      }
    }
    // On mobile: Do nothing - let the anchor tag handle it naturally
  };

  const displayNumber = site.phones[0].replace(/\D/g, "").replace(/(\d{5})(\d{5})/, '$1 $2');

  return (
    <>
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
          <FaWhatsapp className="h-7 w-7 transition-transform duration-300 group-hover:scale-110" />
          
          {/* Tooltip */}
          <span className="absolute right-full mr-3 whitespace-nowrap rounded-lg bg-gray-900 px-3 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none">
            WhatsApp Us
          </span>
        </a>

        {/* 3. Phone/Call Button - BOTTOM */}
        {/* Let the browser handle the tel: link naturally on mobile */}
        <a
          href={telLink(site.phones[0])}
          onClick={handlePhoneClick}
          aria-label={`Call +91 ${displayNumber}`}
          className="group relative grid h-14 w-14 place-items-center rounded-full bg-accent text-accent-foreground shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-2xl active:scale-95"
        >
          <Phone className="h-6 w-6 transition-transform duration-300 group-hover:rotate-12" />
          
          {/* Tooltip with phone number */}
          <span className="absolute right-full mr-3 whitespace-nowrap rounded-lg bg-gray-900 px-3 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none">
            Call +91 {displayNumber}
          </span>
        </a>
      </div>

      {/* Toast Notification for Desktop */}
      {showToast && (
        <div className="fixed bottom-24 right-5 z-50 bg-gray-900 text-white px-4 py-3 rounded-lg shadow-lg text-sm max-w-xs animate-slide-up">
          {toastMessage}
        </div>
      )}

      {/* CSS Animations */}
      <style>{`
        @keyframes slideUp {
          from {
            transform: translateY(1.25rem);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .animate-slide-up {
          animation: slideUp 0.3s ease-out;
        }
      `}</style>
    </>
  );
}