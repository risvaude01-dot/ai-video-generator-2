import express from "express";
import cors from "cors";
import multer from "multer";
import fs from "fs-extra";

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ dest: "uploads/" });

// Dummy endpoint buat generate video
app.post("/api/generate-video", upload.single("image"), async (req, res) => {
  try {
    const { prompt } = req.body;
    console.log("Prompt diterima:", prompt);

    // Simulasi proses AI (delay 3 detik)
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // Kirim hasil video dummy (testing)
    const fakeVideoUrl = "https://www.w3schools.com/html/mov_bbb.mp4";
    res.json({ videoUrl: fakeVideoUrl });
  } catch (err) {
    console.error("❌ Error generating video:", err);
    res.status(500).json({ error: "Gagal generate video" });
  }
});

const PORT = 3000;
app.listen(PORT, () =>
  console.log(`🚀 Backend running on http://localhost:${PORT}`)
);
