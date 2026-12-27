import { useEffect, useState } from 'react';

import { request } from '../api.js';
import { API_URL } from '../config.js';

// The button is on the page twice, so both share one request
let status;
const loadStatus = () => (status ??= request('/downloads').catch(() => ({ available: false })));

const Download = () => {
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    loadStatus().then((result) => setAvailable(result.available));
  }, []);

  return available ? (
    <a className="button" href={`${API_URL}/downloads/apk`}>
      Download App APK for Android
    </a>
  ) : (
    <button type="button" className="button" disabled>
      Android app coming soon
    </button>
  );
};

export default Download;
