import React from 'react';
import { Header } from './components/Layout/Header';
import { PeerIdDisplay } from './components/Connection/PeerIdDisplay';
import { ConnectForm } from './components/Connection/ConnectForm';
import { ConnectionStatus } from './components/Connection/ConnectionStatus';
import { ChatRoom } from './components/Chat/ChatRoom';
import { useUsername } from './hooks/useUsername';
import { usePeerConnection } from './hooks/usePeerConnection';
import './App.css';

function App() {
  const { username, generateNewUsername } = useUsername();
  const {
    peerId,
    connectionStatus,
    connections,
    messages,
    connectToPeer,
    sendMessage,
  } = usePeerConnection(username);

  const handleConnect = async (remotePeerId) => {
    await connectToPeer(remotePeerId);
  };

  return (
    <div className="app">
      <Header 
        username={username} 
        onGenerateUsername={generateNewUsername}
      />
      
      <main className="main-content">
        <aside className="sidebar">
          <div className="sidebar-section">
            <ConnectionStatus 
              connections={connections}
              connectionStatus={connectionStatus}
            />
          </div>
          
          <div className="sidebar-section">
            <PeerIdDisplay peerId={peerId} />
          </div>
          
          <div className="sidebar-section">
            <ConnectForm onConnect={handleConnect} />
          </div>
        </aside>
        
        <section className="chat-section">
          <ChatRoom 
            messages={messages}
            onSendMessage={sendMessage}
            disabled={connections.length === 0}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
