import React, { useState } from "react";

export default function App() {
  const [prompt, setPrompt] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");

  const handleGenerate = async () => {
    if (!prompt.trim() || !image) {
      return alert("Please enter a prompt and select an image!");
    }

    const formData = new FormData();
    formData.append("prompt", prompt);
    formData.append("image", image);

    setLoading(true);
    setVideoUrl("");

    try {
      const res = await fetch("http://localhost:3000/api/generate-video", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      setVideoUrl(data.videoUrl);
    } catch (err) {
      alert("Error generating video.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 flex flex-col items-center justify-center text-white px-6">
      <h1 className="text-3xl md:text-5xl font-bold mb-6 text-center">
        🎬 AI Image-to-Video Generator
      </h1>

      <div className="bg-gray-800 p-6 rounded-2xl shadow-lg w-full max-w-xl">
        <label className="block text-sm mb-2 font-semibold text-gray-300">
          Image:
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
          className="w-full mb-4"
        />

        <label className="block text-sm mb-2 font-semibold text-gray-300">
          Prompt (describe motion):
        </label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="w-full p-3 h-24 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Example: anime girl waving her hand while smiling"
        ></textarea>

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full mt-4 bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 rounded-xl transition-all"
        >
          {loading ? "Generating Video..." : "Generate Video"}
        </button>

        {videoUrl && (
          <div className="mt-6">
            <h2 className="text-lg font-semibold mb-2">Generated Video:</h2>
            <video
              src={videoUrl}
              controls
              className="rounded-xl w-full border border-gray-600"
            />
          </div>
        )}
      </div>

      <p className="mt-6 text-gray-400 text-sm">
        ⚙️ Powered by Pika Labs API — AI Motion Generator
      </p>
    </div>
  );
}
