import React, { useState, useCallback } from 'react';
import './MessageInput.css';

export function MessageInput({ onSendMessage, disabled }) {
  const [message, setMessage] = useState('');

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage('');
    }
  }, [message, disabled, onSendMessage]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  }, [handleSubmit]);

  return (
    <form onSubmit={handleSubmit} className="message-input-container">
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={disabled ? 'Connect to a peer to send messages' : 'Type your message...'}
        className="message-input"
        disabled={disabled}
        rows={1}
      />
      <button 
        type="submit" 
        className="btn-send"
        disabled={!message.trim() || disabled}
      >
        Send
      </button>
    </form>
  );
}
