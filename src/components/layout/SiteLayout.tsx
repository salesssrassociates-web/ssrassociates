// components/layout/SiteLayout.tsx
import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { FloatingActions } from "./FloatingActions";
import { CompareBar } from "@/components/CompareBar";
import { Chatbot } from "@/components/chat/Chatbot";
import { ChatbotProvider } from "@/components/chat/ChatbotContext";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <ChatbotProvider>
      <div className="flex min-h-screen flex-col bg-background">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingActions />
        <CompareBar />
        <Chatbot />
      </div>
    </ChatbotProvider>
  );
}