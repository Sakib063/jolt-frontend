/** The top of a web browser: back, forward, reload and the address. Only a picture. */
const BrowserBar = ({ address }) => (
  <div className="browser-bar">
    <svg viewBox="0 0 80 20" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M16 10H4m5-5-5 5 5 5" />
      <path d="M32 10h12m-5-5 5 5-5 5" opacity="0.45" />
      <path d="M74.5 7A6 6 0 1 0 75 12M75 3v4.5h-4.5" />
    </svg>
    <span>{address}</span>
  </div>
);

export default BrowserBar;
