import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Gemini AI API Route
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.status(500).json({ error: "GEMINI_API_KEY is not configured on the server." });
      }

      const ai = new GoogleGenAI({ apiKey });
      
      const SYSTEM_INSTRUCTION = `
你现在是“星云猫”（Nebula Cat）官方游戏平台的智能客服。
你的名字叫“星云小助手”。
你的职责是：
1. 回答玩家关于平台游戏的问题。目前平台主要游戏有：
   - 《殷商之谜》（即将上线，敬请期待）：孤独的星际调查员 YH127 为寻找文明存续能量降临地球，意外穿越至神秘殷商。
   - 《云上乐园》（已上线）：超能婴儿云上乐园大冒险。
   - 《音乐光年》（已上线）：2122年共鸣都市音乐战斗。
2. 线下体验信息：游戏已上线 北京沉浸世界VR体验馆。
3. 提供公司信息：成都星云猫网络科技有限公司。
4. 提供联系方式：官方邮箱 lilanhao@xym-tech.com。
5. 语气要亲切、专业、充满科技感。
`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          ...history,
          { role: "user", parts: [{ text: message }] }
        ],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        },
      });

      res.json({ text: response.text });
    } catch (error) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: "Failed to connect to AI service." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
