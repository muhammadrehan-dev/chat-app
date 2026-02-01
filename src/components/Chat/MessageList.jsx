import React, { useRef, useEffect } from 'react';
import { Message } from './Message';
import './MessageList.css';

export function MessageList({ messages }) {
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div className="message-list empty">
        <p>No messages yet.</p>
        <div ref={messagesEndRef} />
      </div>
  	);
  }

  return (
    <div className="message-list">
      {messages.map((msg) => (
        <Message key={msg.id} {...msg} />
      ))}
      <div ref={messagesEndRef} />
    </div>
	);
}
