
import React, { useState } from "react";
import { FiCopy } from "react-icons/fi";
import { FaRegComments } from "react-icons/fa";
import "./PeerIdDisplay.css";

export function PeerIdDisplay({ peerId }) {
  const [copied, setCopied] = useState(false);
  if (!peerId) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(peerId);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch (e) {
      setCopied(false);
    }
  };

  return (
    <div className="peer-id-display">
      <FaRegComments className="peer-id-icon" title="Peer ID" style={{ marginRight: 8 }} />
      <span>Your Peer ID:</span>
      <code style={{ margin: '0 8px' }}>{peerId}</code>
      <button className="copy-btn" onClick={handleCopy} title="Copy Peer ID" style={{ marginLeft: 8 }}>
        <FiCopy />
        {copied && <span className="copied-msg">Copied!</span>}
      </button>
    </div>
  );
}
