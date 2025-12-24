import React, { useState } from "react";
import { runRAG } from "./rag"; // Import server logic (Node side)

export default function Elon() {
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    setLoading(true);
    try {
      const res = await runRAG(query);
      setAnswer(res);
    } catch (err) {
      console.error(err);
      setAnswer("❌ Error fetching response");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>🧠 Elon Musk RAG QA Bot</h2>
      <input
        type="text"
        placeholder="Ask a question..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          width: "300px",
          padding: "8px",
          marginRight: "10px",
        }}
      />
      <button
        onClick={handleAsk}
        disabled={!query || loading}
        style={{
          padding: "8px 15px",
          background: "#6b46c1",
          color: "white",
          border: "none",
          borderRadius: "6px",
        }}
      >
        {loading ? "Loading..." : "Ask"}
      </button>

      <div style={{ marginTop: "20px" }}>
        {answer && (
          <p>
            <b>Answer:</b> {answer}
          </p>
        )}
      </div>
    </div>
  );
}
