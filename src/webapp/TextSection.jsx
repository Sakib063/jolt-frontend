/** A heading with text below it. Can show each line as a bullet point. */
const TextSection = ({ title, text, bullets }) => {
  const lines = text
    .split('\n')
    .map((line) => line.replace(/^\s*[-•*]\s*/, '').trim())
    .filter(Boolean);

  return (
    <div className="w-text">
      <h2>{title}</h2>
      {bullets && lines.length > 1 ? (
        <ul>
          {lines.map((line, index) => (
            <li key={index}>{line}</li>
          ))}
        </ul>
      ) : (
        <p>{text}</p>
      )}
    </div>
  );
};

export default TextSection;
