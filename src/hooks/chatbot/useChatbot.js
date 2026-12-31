"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import {
  getChatbotNodes,
  getChatbotConfig,
  sendChatbotMessage,
} from "../../services/chatbotService.js";

const STORAGE_KEY = "portfolio-chatbot-conversation";
const SESSION_EXPIRY = 2 * 60 * 60 * 1000;

const useChatbot = () => {
  const [nodes, setNodes] = useState([]);
  const [config, setConfig] = useState(null);
  const [currentNode, setCurrentNode] = useState(null);
  const [messages, setMessages] = useState([]);

  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState(null);

  const messageId = useRef(0);
  const hasRestoredConversation = useRef(false);

  const createMessage = (role, content) => ({
    id: ++messageId.current,
    role,
    content,
  });

  // Add bot messages
  const addBotMessages = useCallback(async (nodeMessages = []) => {
    for (let i = 0; i < nodeMessages.length; i++) {
      setIsTyping(true);

      await new Promise((resolve) => setTimeout(resolve, 1200));

      setMessages((previous) => [
        ...previous,
        createMessage("bot", nodeMessages[i]),
      ]);

      setIsTyping(false);
    }
  }, []);

  // Display a chatbot node
  const displayNode = useCallback(
    async (node) => {
      if (!node) return;

      setCurrentNode(node);
      await addBotMessages(node.messages);
    },
    [addBotMessages],
  );

  // Initialize chatbot and restore saved conversation
  useEffect(() => {
    let isMounted = true;

    const initializeChatbot = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const [chatbotNodes, chatbotConfig] = await Promise.all([
          getChatbotNodes(),
          getChatbotConfig(),
        ]);

        if (!isMounted) return;

        setNodes(chatbotNodes);
        setConfig(chatbotConfig);

        if (!chatbotConfig.isActive) return;

        const welcomeNode = chatbotNodes.find(
          (node) => node.key === chatbotConfig.welcomeNode,
        );

        if (!welcomeNode) {
          throw new Error("Welcome node could not be found.");
        }

        // Restore previous conversation if available
        let savedConversation = null;

        try {
          const storedData = localStorage.getItem(STORAGE_KEY);

          if (storedData) {
            const parsedData = JSON.parse(storedData);

            const isSessionValid =
              parsedData.lastActivity &&
              Date.now() - parsedData.lastActivity < SESSION_EXPIRY;

            if (isSessionValid) {
              savedConversation = parsedData;
            } else {
              localStorage.removeItem(STORAGE_KEY);
            }
          }
        } catch (storageError) {
          console.error(
            "Unable to restore chatbot conversation:",
            storageError,
          );

          localStorage.removeItem(STORAGE_KEY);
        }

        const hasValidMessages =
          Array.isArray(savedConversation?.messages) &&
          savedConversation.messages.length > 0 &&
          savedConversation.messages.every(
            (message) =>
              message &&
              ["bot", "visitor"].includes(message.role) &&
              typeof message.content === "string",
          );

        if (hasValidMessages) {
          const restoredMessages = savedConversation.messages.map(
            (message) => ({
              id: ++messageId.current,
              role: message.role,
              content: message.content,
            }),
          );

          const restoredNode =
            chatbotNodes.find(
              (node) => node.key === savedConversation.currentNodeKey,
            ) || null;

          setMessages(restoredMessages);
          setCurrentNode(restoredNode);
          hasRestoredConversation.current = true;
        } else {
          setCurrentNode(welcomeNode);

          setMessages(
            welcomeNode.messages.map((content) =>
              createMessage("bot", content),
            ),
          );

          hasRestoredConversation.current = true;
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Unable to load chatbot.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    initializeChatbot();

    return () => {
      isMounted = false;
    };
  }, []);

  // Save conversation whenever it changes
  useEffect(() => {
    if (isLoading || !config?.isActive || !hasRestoredConversation.current) {
      return;
    }

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          messages,
          currentNodeKey: currentNode?.key || null,
          lastActivity: Date.now(),
        }),
      );
    } catch (storageError) {
      console.error("Unable to save chatbot conversation:", storageError);
    }
  }, [messages, currentNode, isLoading, config]);

  // Handle quick reply selection
  const selectOption = useCallback(
    (option) => {
      if (!option || !option.nextNode) return;

      const nextNode = nodes.find((node) => node.key === option.nextNode);

      if (!nextNode) {
        setError("The requested conversation node was not found.");
        return;
      }

      setMessages((previous) => [
        ...previous,
        createMessage("visitor", option.label),
      ]);

      setError(null);
      displayNode(nextNode);
    },
    [nodes, displayNode],
  );

  // Handle visitor free-text messages
  const sendMessage = useCallback(
    async (text) => {
      const message = text.trim();

      if (!message || isSending || !config?.isActive) return;

      setMessages((previous) => [
        ...previous,
        createMessage("visitor", message),
      ]);

      setIsSending(true);
      setError(null);

      try {
        const result = await sendChatbotMessage(message);

        if (result.matched && result.node) {
          displayNode(result.node);
        } else {
          setCurrentNode(null);

          addBotMessages(
            config.fallback?.messages || [
              "I could not find an exact answer to that.",
            ],
          );
        }
      } catch (err) {
        setError(err.message || "Unable to send your message.");

        addBotMessages(["Something went wrong. Please try again."]);
      } finally {
        setIsSending(false);
      }
    },
    [config, isSending, displayNode, addBotMessages],
  );

  // Reset conversation to welcome node
  const resetChat = useCallback(() => {
    if (!config?.isActive) return;

    const welcomeNode = nodes.find((node) => node.key === config.welcomeNode);

    if (!welcomeNode) return;

    setMessages(
      welcomeNode.messages.map((content) => createMessage("bot", content)),
    );

    setCurrentNode(welcomeNode);
    setError(null);
  }, [config, nodes]);

  return {
    nodes,
    config,
    currentNode,
    messages,

    isLoading,
    isSending,
    isTyping,
    isActive: config?.isActive ?? false,
    error,

    options: currentNode?.options || [],
    links: currentNode?.links || [],
    fallbackCtas: Array.isArray(config?.fallback?.ctas)
      ? config.fallback.ctas
      : [],

    selectOption,
    sendMessage,
    resetChat,
  };
};

export default useChatbot;
