import React from 'react';
import './ConnectionStatus.css';

export function ConnectionStatus({ connections, connectionStatus }) {
  const getStatusText = () => {
    if (connectionStatus === 'connected') {
      return connections.length === 0
        ? 'Connected - No peers yet'
        : `Connected - ${connections.length} peer${connections.length > 1 ? 's' : ''}`;
    }
    if (connectionStatus === 'connecting') {
      return 'Connecting...';
    }
    return 'Disconnected';
  };

  const getStatusClass = () => {
    if (connectionStatus === 'connected') {
      return connections.length > 0 ? 'status-connected' : 'status-connected-alone';
    }
    if (connectionStatus === 'connecting') {
      return 'status-connecting';
    }
    return 'status-disconnected';
  };

  return (
    <div className={`connection-status ${getStatusClass()}`}>
      <div className="status-indicator"></div>
      <span className="status-text">{getStatusText()}</span>
      {connections.length > 0 && (
        <div className="peer-list">
          {connections.map((peerId) => (
            <span key={peerId} className="peer-badge">
              {peerId.slice(0, 8)}...
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
