"use client";

import { useState } from "react";

export default function FeedbackForm({
  onUnauthorized,
}: {
  onUnauthorized?: () => void;
}) {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const submitFeedback = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      onUnauthorized?.();
      return;
    }

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/feedback`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ message }),
      }
    );

    if (res.status === 401) {
      localStorage.removeItem("token");
      onUnauthorized?.();
      return;
    }

    setMessage("");
    setStatus("Feedback submitted successfully");
    setTimeout(() => setStatus(""), 3000);
  };

  return (
    <div
      style={{
        background: "#ffffff",
        padding: 20,
        borderRadius: 12,
        boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
      }}
    >
      <textarea
        placeholder="Enter your feedback here..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        style={{
          width: "100%",
          minHeight: 100,
          padding: 10,
          borderRadius: 8,
          border: "1px solid #ccc",
          resize: "vertical",
        }}
      />

      <button
        onClick={submitFeedback}
        style={{
          marginTop: 12,
          padding: "10px 18px",
          background: "#667eea",
          color: "#fff",
          border: "none",
          borderRadius: 8,
          cursor: "pointer",
        }}
      >
        Submit Feedback
      </button>

      {status && (
        <p
          style={{
            marginTop: 10,
            color: "green",
            fontSize: 14,
          }}
        >
          {status}
        </p>
      )}
    </div>
  );
}
