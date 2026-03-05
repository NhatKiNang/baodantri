import React, { useState } from "react";

const ChatBox = () => {
  const [msg, setMsg] = useState("");
  const [chat, setChat] = useState([]);

  const send = () => {
    if (!msg) return;

    setChat([...chat, { user: msg, bot: "AI đang phân tích tin tức..." }]);
    setMsg("");
  };

  return (
    <div className="chatbox">
      <h4>AI Chat</h4>

      <div className="chat-body">
        {chat.map((c, i) => (
          <div key={i}>
            <p>
              <b>Bạn:</b> {c.user}
            </p>
            <p>
              <b>AI:</b> {c.bot}
            </p>
          </div>
        ))}
      </div>

      <input
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
        placeholder="Hỏi tin tức..."
      />

      <button onClick={send}>Gửi</button>
    </div>
  );
};

export default ChatBox;
