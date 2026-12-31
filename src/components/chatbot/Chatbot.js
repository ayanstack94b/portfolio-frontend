"use client";

import { useState } from "react";
import { AnimatePresence } from "motion/react";

import ChatbotLauncher from "./ChatbotLauncher";
import ChatbotWindow from "./ChatbotWindow";
import useChatbot from "@/src/hooks/chatbot/useChatbot";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);

  // Keep conversation state alive when the window closes.
  const chatbot = useChatbot();

  const toggleChat = () => {
    setIsOpen((previous) => !previous);
  };

  const closeChat = () => {
    setIsOpen(false);
  };

  return (
    <>
      <ChatbotLauncher isOpen={isOpen} onClick={toggleChat} />

      <AnimatePresence>
        {isOpen && <ChatbotWindow onClose={closeChat} chatbot={chatbot} />}
      </AnimatePresence>
    </>
  );
}
