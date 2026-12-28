import { useCallback, useEffect, useState } from 'react';

import { request } from '../api.js';
import { onTokenChange, readToken, writeToken } from './tokenStore.js';

/** The logged-in user, remembered between visits and shared by every open tab. */
const useSession = () => {
  const [token, setToken] = useState(readToken);
  const [notice, setNotice] = useState(null);

  useEffect(() => onTokenChange(() => setToken(readToken())), []);

  const change = useCallback((value, message = null) => {
    writeToken(value);
    setToken(value);
    setNotice(message);
  }, []);

  const logIn = async (path, body) => {
    const data = await request(path, { method: 'POST', body });
    change(data.token);
  };

  const logOut = useCallback(() => {
    change(null);
    window.location.hash = '';
  }, [change]);

  const api = useCallback(
    async (path, options) => {
      try {
        return await request(path, { ...options, token });
      } catch (err) {
        if (err.status === 401) change(null, 'Please log in again');
        throw err;
      }
    },
    [token, change]
  );

  return { token, notice, logIn, logOut, api };
};

export default useSession;
