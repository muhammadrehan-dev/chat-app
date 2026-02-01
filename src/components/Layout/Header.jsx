import React from 'react';
import './Header.css';

export function Header({ username, onGenerateUsername }) {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-title">P2P Chat</h1>
        <div className="header-user">
          <span className="username-label">Username:</span>
          <span className="username-value">{username}</span>
          <button className="btn-generate" onClick={onGenerateUsername}>
            New Username
          </button>
        </div>
      </div>
    </header>
  );
}
