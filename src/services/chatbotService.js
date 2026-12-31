const API_URL = process.env.NEXT_PUBLIC_API_URL;

const CHATBOT_ENDPOINT = `${API_URL}/chatbot`;
const CONFIG_ENDPOINT = `${API_URL}/chatbot-config`;

const request = async (url, options = {}) => {
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    cache: "no-store",
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Chatbot request failed");
  }

  return result.data;
};

// Fetch published chatbot nodes
export const getChatbotNodes = async () => {
  const data = await request(CHATBOT_ENDPOINT);

  return data.nodes || [];
};

// Fetch chatbot configuration
export const getChatbotConfig = async () => {
  const data = await request(CONFIG_ENDPOINT);

  return data.config;
};

// Send visitor message for keyword matching
export const sendChatbotMessage = async (message) => {
  return request(`${CHATBOT_ENDPOINT}/message`, {
    method: "POST",
    body: JSON.stringify({ message }),
  });
};
