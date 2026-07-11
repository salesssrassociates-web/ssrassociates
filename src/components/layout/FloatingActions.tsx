"use client";

import { useState } from "react";
import { Phone } from "lucide-react";
import { site, telLink, whatsappLink } from "@/data/site";

export function FloatingActions() {
  const [debug, setDebug] = useState("");

  const handlePhoneClick = () => {
    const phoneNumber = site.phones[0];
    const telUrl = telLink(phoneNumber);
    
    // Log everything
    console.log("=== Phone Click Debug ===");
    console.log("Phone Number:", phoneNumber);
    console.log("Tel URL:", telUrl);
    console.log("Redirecting...");
    
    setDebug(`Calling: ${phoneNumber}`);
    
    // Try to open dialer
    try {
      window.location.href = telUrl;
    } catch (error) {
      console.error("Error opening dialer:", error);
      alert("Could not open dialer. Check console for details.");
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
      {/* Debug display (remove after testing) */}
      {debug && (
        <div className="bg-black text-white text-xs p-2 rounded mb-2">
          {debug}
        </div>
      )}
      
      {/* WhatsApp Button */}
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group grid h-14 w-14 place-items-center rounded-full text-white shadow-lg transition hover:scale-110"
        style={{ backgroundColor: "oklch(0.68 0.18 145)" }}
      >
        <svg viewBox="0 0 32 32" className="h-7 w-7 fill-current" aria-hidden="true">
          <path d="M19.11 17.28c-.27-.14-1.6-.79-1.84-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.31.2-.58.07-.27-.14-1.14-.42-2.17-1.34-.8-.72-1.34-1.6-1.5-1.87-.16-.27-.02-.42.12-.55.12-.12.27-.31.4-.47.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.47-.07-.14-.61-1.47-.84-2.02-.22-.53-.45-.46-.61-.47l-.52-.01c-.18 0-.47.07-.72.34-.25.27-.94.92-.94 2.24 0 1.32.96 2.6 1.1 2.78.14.18 1.9 2.9 4.6 4.06.64.28 1.14.44 1.53.57.64.2 1.22.17 1.68.1.51-.08 1.6-.65 1.83-1.28.23-.63.23-1.17.16-1.28-.06-.12-.24-.19-.51-.33zM16 3C8.82 3 3 8.82 3 16c0 2.35.63 4.55 1.72 6.45L3 29l6.72-1.77A12.94 12.94 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3z" />
        </svg>
      </a>

      {/* Phone Button - Opens Dialer */}
      <button
        onClick={handlePhoneClick}
        aria-label="Call us"
        className="grid h-14 w-14 place-items-center rounded-full bg-accent text-accent-foreground shadow-lg transition hover:scale-110 cursor-pointer"
      >
        <Phone className="h-6 w-6" />
      </button>
    </div>
  );
}