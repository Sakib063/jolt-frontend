/** The first letter of a name on a tinted square. */
const Avatar = ({ name }) => (
  <span className="w-avatar" aria-hidden="true">
    {[...name.trim()][0]?.toUpperCase()}
  </span>
);

export default Avatar;
