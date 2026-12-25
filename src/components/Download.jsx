import { APK_URL } from '../config.js';

const Download = () =>
  APK_URL ? (
    <a className="button" href={APK_URL} download>
      Download for Android
    </a>
  ) : (
    <p className="soon">The Android app is on its way. The download will be on this page.</p>
  );

export default Download;
