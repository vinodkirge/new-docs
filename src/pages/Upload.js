import React, { useState, useRef } from "react";

export default function Upload() {
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);
  const [lang, setLang] = useState("EN");
  const [voiceText, setVoiceText] = useState("");
  const [mode, setMode] = useState("document"); // 'document' or 'voice'
  const [isRecording, setIsRecording] = useState(false);

  const fileInputRef = useRef(null);

  const handleFileClick = () => fileInputRef.current.click();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === "document" && !file) return alert("Please select a file");
    if (mode === "voice" && !voiceText) return alert("Please record voice first");
    alert(`✅ Uploaded: ${title || (file?.name || "Voice Upload")} (${lang})`);
    setTitle(""); setFile(null); setVoiceText("");
  };

  // 🎤 Simulate voice recording
  const handleRecord = () => {
    if (isRecording) {
      setIsRecording(false);
      setVoiceText("This is a simulated transcription of your voice input. (AI will process this in real version)");
    } else {
      setIsRecording(true);
      setVoiceText("");
    }
  };

  return (
    <div style={{ padding: "30px", background: "#F3F4F6", minHeight: "100vh", fontFamily: "Inter, sans-serif" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
        <div>
          <h2 style={{ fontSize: "28px", margin: "0", color: "#1F2937" }}>📤 Smart Upload & Ingestion</h2>
          <p style={{ color: "#4B5563", marginTop: "6px" }}>
            Upload PDFs, images, or speak directly — our AI will handle the rest.
          </p>
        </div>
        <button style={{
          padding: "10px 18px",
          borderRadius: "8px",
          background: "#E5E7EB",
          color: "#374151",
          border: "none",
          fontWeight: 600,
          cursor: "pointer"
        }}>📦 Bulk Ingest</button>
      </div>

      {/* Mode Switch */}
      <div style={{
        display: "flex",
        gap: "12px",
        marginBottom: "20px",
        background: "#fff",
        padding: "8px",
        borderRadius: "12px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
        width: "fit-content"
      }}>
        <button
          onClick={() => setMode("document")}
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            background: mode === "document" ? "#2563EB" : "transparent",
            color: mode === "document" ? "#fff" : "#374151",
            fontWeight: 600
          }}
        >
          📄 Upload Document
        </button>
        <button
          onClick={() => setMode("voice")}
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            background: mode === "voice" ? "#2563EB" : "transparent",
            color: mode === "voice" ? "#fff" : "#374151",
            fontWeight: 600
          }}
        >
          🎤 Voice Input (Optional)
        </button>
      </div>

      {/* Upload Form */}
      <div style={{
        background: "#fff",
        borderRadius: "16px",
        padding: "30px",
        maxWidth: "800px",
        boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
      }}>
        <form onSubmit={handleSubmit}>

          {/* Title */}
          <label style={{ display: "block", marginBottom: "6px", fontWeight: 600 }}>📌 Document Title</label>
          <input
            type="text"
            placeholder="Enter a title (optional)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "10px",
              border: "1px solid #D1D5DB",
              marginBottom: "20px",
              fontSize: "15px",
            }}
          />

          {/* Language */}
          <label style={{ display: "block", marginBottom: "6px", fontWeight: 600 }}>🌐 Language</label>
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "10px",
              border: "1px solid #D1D5DB",
              marginBottom: "20px",
              fontSize: "15px",
            }}
          >
            <option>EN</option>
            <option>ML</option>
            <option>EN/ML</option>
          </select>

          {/* Document Upload Section */}
          {mode === "document" && (
            <div
              onClick={handleFileClick}
              style={{
                border: "2px dashed #93C5FD",
                borderRadius: "16px",
                padding: "40px",
                textAlign: "center",
                background: "#F0F9FF",
                cursor: "pointer",
                marginBottom: "24px",
                transition: "0.2s",
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = "#E0F2FE"}
              onMouseLeave={(e) => e.currentTarget.style.background = "#F0F9FF"}
            >
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: "none" }}
                onChange={(e) => setFile(e.target.files[0])}
              />
              <div style={{ fontSize: "50px", marginBottom: "10px" }}>📁</div>
              <p style={{ fontSize: "18px", margin: 0, color: "#1E3A8A" }}>
                {file ? `✅ ${file.name}` : "Click to upload or drag & drop your document"}
              </p>
              <p style={{ color: "#6B7280", marginTop: "6px" }}>Supports PDF, DOCX, PNG, JPG</p>
            </div>
          )}

          {/* Voice Upload Section */}
          {mode === "voice" && (
            <div style={{
              textAlign: "center",
              padding: "40px",
              borderRadius: "16px",
              border: "2px solid #A7F3D0",
              background: "#ECFDF5",
              marginBottom: "24px"
            }}>
              <div style={{ fontSize: "48px", marginBottom: "12px" }}>🎙️</div>
              <p style={{ fontSize: "18px", marginBottom: "20px", color: "#065F46" }}>
                {isRecording ? "🎤 Listening... Click again to stop." : "Click below to start voice recording"}
              </p>
              <button
                type="button"
                onClick={handleRecord}
                style={{
                  padding: "14px 28px",
                  background: isRecording ? "#DC2626" : "#10B981",
                  color: "#fff",
                  fontSize: "16px",
                  borderRadius: "8px",
                  border: "none",
                  cursor: "pointer",
                  fontWeight: "bold",
                  transition: "0.3s"
                }}
              >
                {isRecording ? "🛑 Stop Recording" : "🎙️ Start Recording"}
              </button>

              {voiceText && (
                <div style={{
                  marginTop: "24px",
                  background: "#fff",
                  padding: "20px",
                  borderRadius: "10px",
                  border: "1px solid #D1FAE5",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
                  textAlign: "left"
                }}>
                  <h3 style={{ margin: "0 0 10px", color: "#047857" }}>🧠 Transcribed Text:</h3>
                  <p style={{ color: "#065F46", lineHeight: "1.6" }}>{voiceText}</p>
                </div>
              )}
            </div>
          )}

          {/* Submit Buttons */}
          <div style={{ display: "flex", gap: "12px" }}>
            <button
              type="submit"
              style={{
                padding: "12px 24px",
                background: "#2563EB",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              🚀 Upload
            </button>
            <button
              type="button"
              onClick={() => { setTitle(""); setFile(null); setVoiceText(""); }}
              style={{
                padding: "12px 24px",
                background: "#E5E7EB",
                color: "#374151",
                border: "none",
                borderRadius: "8px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              🔄 Clear
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
