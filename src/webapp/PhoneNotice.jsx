import Download from '../components/Download.jsx';
import Logo from '../components/Logo.jsx';

const PhoneNotice = () => (
  <main className="w-narrow">
    <Logo />
    <h1>Use the JOLT app on your phone</h1>
    <p>This page is made for computers. The Android app has the same jobs and the same account.</p>
    <Download />
    <a href="/">See what JOLT does</a>
  </main>
);

export default PhoneNotice;
