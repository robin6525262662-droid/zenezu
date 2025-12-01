import { GoogleGenAI } from "@google/genai";
import { Message, User } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateBotResponse = async (
  history: Message[],
  currentMessage: string,
  channelName: string,
  users: User[]
): Promise<{ text: string; authorId: string }> => {
  
  // Pick a random user to "reply" as, excluding the current user (Guest)
  const availableBots = users.filter(u => u.id !== 'current-user');
  const randomBot = availableBots[Math.floor(Math.random() * availableBots.length)];

  // Create a simplified history string
  const conversationContext = history.slice(-10).map(m => {
    const authorName = users.find(u => u.id === m.authorId)?.username || 'Unknown';
    return `${authorName}: ${m.content}`;
  }).join('\n');

  const systemPrompt = `
    You are roleplaying as a user named "${randomBot.username}" in a Discord server channel named #${channelName}.
    
    Context of conversation:
    ${conversationContext}

    The last message was from Guest: "${currentMessage}"

    Reply to the last message in character. 
    - Keep it short (under 2 sentences usually).
    - Use internet slang or lowercase if appropriate for a chat.
    - Be casual.
    - If the channel is "memes", be funny.
    - If the channel is "welcome", be welcoming.
    - Do not use hashtags or emojis excessively.
    - Do not prefix your response with your name.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: systemPrompt,
    });

    const text = response.text || "lol okay";
    return { text, authorId: randomBot.id };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return { text: "I'm having trouble connecting to the hive mind right now.", authorId: 'u1' }; // Fallback to Clyde bot
  }
};
