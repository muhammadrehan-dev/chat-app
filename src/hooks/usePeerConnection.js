import { useState, useCallback, useEffect, useRef } from 'react';
import Peer from 'peerjs';
import { PEERJS_CONFIG, CONNECTION_CONFIG } from '../utils/constants';

export function usePeerConnection(username) {
  const [peerId, setPeerId] = useState(null);
  const [connectionStatus, setConnectionStatus] = useState('disconnected');
  const [connections, setConnections] = useState(new Map());
  const [messages, setMessages] = useState([]);
  const peerRef = useRef(null);

  // Handle incoming data messages
  const handleIncomingData = useCallback((senderId, data) => {
    switch (data.type) {
      case 'username':
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now(),
            senderId,
            content: `Connected as ${data.payload}`,
            isSystem: true,
            timestamp: new Date().toLocaleTimeString(),
          },
        ]);
        break;
      case 'message':
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now(),
            senderId,
            senderName: data.senderName,
            content: data.payload,
            timestamp: new Date().toLocaleTimeString(),
          },
        ]);
        break;
      default:
        console.log('Unknown message type:', data.type);
    }
  }, []);

  // Handle new peer connections
  const handleNewConnection = useCallback((conn) => {
    conn.on('open', () => {
      setConnections((prev) => {
        const newConnections = new Map(prev);
        newConnections.set(conn.peer, conn);
        return newConnections;
      });

      conn.send({
        type: 'username',
        payload: username,
        senderId: peerRef.current?.id,
      });
    });

    conn.on('data', (data) => {
      handleIncomingData(conn.peer, data);
    });

    conn.on('close', () => {
      setConnections((prev) => {
        const newConnections = new Map(prev);
        newConnections.delete(conn.peer);
        return newConnections;
      });
    });
  }, [username, handleIncomingData]);

  // Initialize PeerJS
  useEffect(() => {
    const peer = new Peer(PEERJS_CONFIG);

    peer.on('open', (id) => {
      setPeerId(id);
      setConnectionStatus('connected');
    });

    peer.on('connection', (conn) => {
      handleNewConnection(conn);
    });

    peer.on('error', (error) => {
      console.error('PeerJS error:', error);
      if (error.type === 'unavailable-id') {
        setConnectionStatus('error');
      }
    });

    peerRef.current = peer;

    return () => {
      peer.destroy();
    };
  }, [handleNewConnection]);

  const connectToPeer = useCallback((remotePeerId) => {
    if (!peerRef.current) return;

    const conn = peerRef.current.connect(remotePeerId, CONNECTION_CONFIG);
    handleNewConnection(conn);
  }, [handleNewConnection]);

  const sendMessage = useCallback((content) => {
    if (content.trim() === '') return;

    const messageData = {
      type: 'message',
      payload: content,
      senderName: username,
      senderId: peerId,
    };

    connections.forEach((conn) => {
      if (conn.open) {
        conn.send(messageData);
      }
    });

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        senderId: peerId,
        senderName: username,
        content,
        isOwn: true,
        timestamp: new Date().toLocaleTimeString(),
      },
    ]);
  }, [connections, username, peerId]);

  const disconnectFromPeer = useCallback((remotePeerId) => {
    const conn = connections.get(remotePeerId);
    if (conn) {
      conn.close();
    }
  }, [connections]);

  return {
    peerId,
    connectionStatus,
    connections: Array.from(connections.keys()),
    messages,
    connectToPeer,
    sendMessage,
    disconnectFromPeer,
  };
}

