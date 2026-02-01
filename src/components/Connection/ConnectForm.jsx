import React, { useState } from "react";
import "./ConnectForm.css";

export function ConnectForm({ onConnect }) {
  const [peerId, setPeerId] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (peerId.trim()) {
      onConnect(peerId.trim());
      setPeerId("");
    }
  };

  return (
    <form className="connect-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={peerId}
        onChange={(e) => setPeerId(e.target.value)}
        placeholder="Enter peer ID to connect"
        className="connect-input"
      />
      <button type="submit" className="btn-connect">
        Connect
      </button>
    </form>
  );
}
