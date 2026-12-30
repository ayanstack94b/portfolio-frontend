"use client";

import { useState } from "react";
import { AnimatePresence } from "motion/react";

import ChatbotLauncher from "./ChatbotLauncher";
import ChatbotWindow from "./ChatbotWindow";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);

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
        {isOpen && <ChatbotWindow onClose={closeChat} />}
      </AnimatePresence>
    </>
  );
}
