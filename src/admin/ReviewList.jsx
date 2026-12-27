import Stars from '../components/Stars.jsx';
import formatDate from './formatDate.js';

const ReviewList = ({ reviews, onChange }) => {
  if (!reviews.length) return <p>No reviews yet.</p>;

  const pathOf = (review) => `/admin-secret/reviews/${review._id}`;
  const remove = (review) => {
    if (window.confirm(`Delete the review by ${review.name}? This cannot be undone.`)) {
      onChange({ path: pathOf(review), method: 'DELETE' });
    }
  };

  return (
    <ul className="review-list">
      {reviews.map((review) => (
        <li key={review._id}>
          <div>
            <Stars rating={review.rating} />
            <p>{review.text}</p>
            <small>
              {review.name}, {formatDate(review.createdAt)}
            </small>
          </div>
          <div className="actions">
            <button type="button" className="text-link" onClick={() => remove(review)}>
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default ReviewList;
