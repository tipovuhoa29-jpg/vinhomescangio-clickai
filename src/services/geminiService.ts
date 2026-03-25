import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getProjectInfo() {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: "Hãy cung cấp thông tin chi tiết về dự án Vinhomes Cần Giờ (Vinhomes Long Beach Cần Giờ). Bao gồm: Vị trí, quy mô, các phân khu, tiện ích nổi bật, và tiềm năng đầu tư. Trả về định dạng JSON.",
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
    },
  });

  return JSON.parse(response.text);
}
