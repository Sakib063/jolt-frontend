import { useEffect, useState } from 'react';

import { request } from '../api.js';
import ReviewForm from './ReviewForm.jsx';
import Stars from './Stars.jsx';

const Reviews = () => {
  const [reviews, setReviews] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    request('/reviews').then(setReviews, () => setError('Reviews could not be loaded right now.'));
  }, []);

  return (
    <section className="reviews" id="reviews">
      <h2>What people say</h2>
      <div className="reviews-body">
        <div>
          {error && <p>{error}</p>}
          {reviews?.length === 0 && <p>No reviews yet. If you&rsquo;ve used the app, yours can be the first.</p>}
          {reviews?.length > 0 && (
            <ul>
              {reviews.map((review) => (
                <li key={review._id}>
                  <Stars rating={review.rating} />
                  <p>{review.text}</p>
                  <strong>{review.name}</strong>
                </li>
              ))}
            </ul>
          )}
        </div>
        <ReviewForm />
      </div>
    </section>
  );
};

export default Reviews;
