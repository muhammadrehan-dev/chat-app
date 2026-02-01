import { useState, useCallback } from 'react';
import { generateUsername } from '../utils/usernameGenerator';
import { APP_CONFIG } from '../utils/constants';

export function useUsername() {
  const [username, setUsername] = useState(() => {
    const saved = localStorage.getItem('chat-username');
    return saved || generateUsername();
  });

  const generateNewUsername = useCallback(() => {
    const newUsername = generateUsername();
    setUsername(newUsername);
    localStorage.setItem('chat-username', newUsername);
    return newUsername;
  }, []);

  const updateUsername = useCallback((newUsername) => {
    const trimmed = newUsername.trim().slice(0, APP_CONFIG.maxUsernameLength);
    setUsername(trimmed);
    localStorage.setItem('chat-username', trimmed);
  }, []);

  return {
    username,
    generateNewUsername,
    updateUsername,
  };
}

