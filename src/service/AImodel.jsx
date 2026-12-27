import { GoogleGenerativeAI } from "@google/generative-ai"; //

const apiKey = import.meta.env.VITE_GOOGLE_GEMINI_API_KEY; //
const genAI = new GoogleGenerativeAI(apiKey);

export const chatSession = genAI.getGenerativeModel({
  model: "gemini-3-flash-preview", //
}).startChat({
  generationConfig: {
    responseMimeType: "application/json",
  },
  history:[],
});