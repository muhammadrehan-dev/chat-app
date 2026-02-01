import React from 'react';
import './Message.css';

export function Message({ message }) {
  const { content, senderName, timestamp, isOwn, isSystem } = message;

  if (isSystem) {
    return (
      <div className="message message-system">
        <span className="message-content">{content}</span>
        <span className="message-time">{timestamp}</span>
      </div>
    );
  }

  return (
    <div className={`message ${isOwn ? 'message-own' : 'message-other'}`}>
      <div className="message-header">
        <span className="message-sender">{isOwn ? 'You' : senderName}</span>
        <span className="message-time">{timestamp}</span>
      </div>
      <div className="message-bubble">
        <span className="message-content">{content}</span>
      </div>
      </div>
  );
}
