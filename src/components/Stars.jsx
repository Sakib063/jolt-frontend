const Stars = ({ rating }) => (
  <span className="stars" role="img" aria-label={`${rating} out of 5 stars`}>
    {'★'.repeat(rating)}
    <span>{'★'.repeat(5 - rating)}</span>
  </span>
);

export default Stars;
