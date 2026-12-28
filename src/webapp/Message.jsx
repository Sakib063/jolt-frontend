const Message = ({ title, text, children }) => (
  <div className="w-message" role="status">
    {title && <h2>{title}</h2>}
    <p>{text}</p>
    {children}
  </div>
);

export default Message;
