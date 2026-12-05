
import express from "express";
import cors from "cors";
import { KokoroTTS } from "kokoro-js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

let tts;

async function startServer() {
  console.log("Loading Kokoro AI model...");

  tts = await KokoroTTS.from_pretrained(
    "onnx-community/Kokoro-82M-ONNX",
    {
      dtype: "q8",
      device: "cpu",
    }
  );

  console.log("Kokoro model loaded!");

  app.post("/api/tts", async (req, res) => {
    try {
      const { text, voice } = req.body;

      if (!text) {
        return res.status(400).json({ error: "Please enter text" });
      }

      const audio = await tts.generate(text, {
        voice: voice || "af_heart",
      });

      const wav = Buffer.from(await audio.toBlob().arrayBuffer());

      res.setHeader("Content-Type", "audio/wav");
      res.send(wav);

    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Speech generation failed" });
    }
  });

  app.listen(PORT, () => {
    console.log(`Backend running at http://localhost:${PORT}`);
  });
}

startServer().catch(console.error);
