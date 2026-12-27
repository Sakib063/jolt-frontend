import { API_URL } from '../config.js';

// Goes through the backend, which counts the download and then opens the file on GitHub
const Download = () => (
  <a className="button" href={`${API_URL}/downloads/apk`}>
    Download App APK for Android
  </a>
);

export default Download;
