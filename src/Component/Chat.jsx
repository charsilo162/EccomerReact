import React from "react";

export const Chat = ({ items = [] }) => {
  const messages = [
    { sender: "user", text: "hello chatbot" },
    { sender: "bot", text: "Hello! How can I help you?" },
    { sender: "user", text: "can you get me todays date?" },
    { sender: "bot", text: "Today is September 27" },
    { sender: "user", text: "how about flip a coin" },
    { sender: "bot", text: "Sure! You got heads" },
  ];

  return (
    <div className="w-full max-w-2xl bg-white shadow-xl rounded-2xl p-6 space-y-6">

      {/* Input Section */}
      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Send a message to Chatbot"
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition">
          Send
        </button>
      </div>

      {/* Chat Messages */}
      <div className="space-y-6">
        {items.map((message, index) => (
          <div
            key={index}
            className={`flex items-start gap-3 ${message.sender === "user" ? "justify-end" : ""
              }`}
          >
            {message.sender === "bot" && (
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white">
                🤖
              </div>
            )}

            <div
              className={`px-4 py-2 rounded-xl max-w-xs ${message.sender === "user"
                  ? "bg-gray-200 text-gray-800 rounded-tr-sm"
                  : "bg-gray-200 text-gray-800 rounded-tl-sm"
                }`}
            >
              {message.text}
            </div>

            {message.sender === "user" && (
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white">
                👤
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};