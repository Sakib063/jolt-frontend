import Stars from '../components/Stars.jsx';
import formatDate from './formatDate.js';

const ReviewList = ({ reviews, onChange }) => {
  if (!reviews.length) return <p>No reviews yet.</p>;

  const pathOf = (review) => `/admin/reviews/${review._id}`;
  const toggle = (review) =>
    onChange({ path: pathOf(review), method: 'PATCH', body: { approved: !review.approved } });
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
              {review.name}, {formatDate(review.createdAt)}.{' '}
              {review.approved ? 'On the site' : 'Waiting for approval'}
            </small>
          </div>
          <div className="actions">
            <button type="button" className="text-link" onClick={() => toggle(review)}>
              {review.approved ? 'Hide' : 'Approve'}
            </button>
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
