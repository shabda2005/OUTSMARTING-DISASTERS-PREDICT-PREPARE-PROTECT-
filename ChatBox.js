// ChatBox.js
import React, { useState } from "react";

const ChatBox = () => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);

    try {
      const res = await fetch("http://localhost:5001/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });
      const data = await res.json();
      const botMessage = { sender: "bot", text: data.response };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "⚠️ Server error. Please try again." },
      ]);
    }

    setInput("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <>
      {/* Injected CSS */}
      <style>{`
      body {
      margin: 0;
      padding: 0;
      background: linear-gradient(135deg, #dff6ff, #b0e0e6);
    }
        .chatbox-container {
          padding: 2rem;
          max-width: 700px;
          margin: 3rem auto;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: #fff;
          border-radius: 12px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
        }
        .chatbox-header {
          font-size: 1.8rem;
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 1.5rem;
          text-align: center;
        }
        .chatbox-messages {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          border: 1px solid #e0e0e0;
          border-radius: 8px;
          padding: 1rem;
          height: 300px;
          overflow-y: auto;
          margin-bottom: 1.5rem;
          background: #fafafa;
        }
        .chatbox-messages::-webkit-scrollbar {
          width: 8px;
        }
        .chatbox-messages::-webkit-scrollbar-thumb {
          background: rgba(0, 0, 0, 0.2);
          border-radius: 4px;
        }
        .chatbox-message {
          max-width: 75%;
          padding: 0.6rem 0.8rem;
          line-height: 1.4;
          border-radius: 12px;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
        }
        .chatbox-message.user {
          background: #dcf8c6;
          align-self: flex-end;
          text-align: right;
        }
        .chatbox-message.bot {
          background: #ffffff;
          align-self: flex-start;
        }
        .chatbox-input-group {
          display: flex;
          gap: 0.5rem;
          align-items: center;
        }
        .chatbox-input-group input {
          flex: 1;
          padding: 0.75rem 1rem;
          font-size: 1rem;
          border: 1px solid #ccc;
          border-radius: 8px;
          outline: none;
          transition: border-color 0.2s ease;
        }
        .chatbox-input-group input:focus {
          border-color: #4caf50;
        }
        .chatbox-input-group button {
          padding: 0.75rem 1.5rem;
          font-size: 1rem;
          border: none;
          border-radius: 8px;
          background-color: #4caf50;
          color: #fff;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          transition: background-color 0.2s ease, transform 0.2s ease;
        }
        .chatbox-input-group button:hover {
          background-color: #388e3c;
          transform: translateY(-1px);
        }
      `}</style>

      <div className="chatbox-container">
        <h2 className="chatbox-header">💬 Ask the Assistant</h2>

        <div className="chatbox-messages">
          {messages.map((msg, idx) => (
            <div key={idx} className={`chatbox-message ${msg.sender}`}>
              <strong>{msg.sender === "user" ? "You" : "Bot"}:</strong> {msg.text}
            </div>
          ))}
        </div>

        <div className="chatbox-input-group">
          <input
            type="text"
            placeholder="Type your question..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      </div>
    </>
  );
};

export default ChatBox;
