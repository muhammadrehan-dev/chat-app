import React from 'react';
import { MessageList } from './MessageList';
import { MessageInput } from './MessageInput';
import './ChatRoom.css';

export function ChatRoom({ messages, onSendMessage, disabled }) {
  return (
    <div className="chat-room">
      <MessageList messages={messages} />
      <MessageInput 
        onSendMessage={onSendMessage} 
        disabled={disabled}
      />
    </div>
  );
}
