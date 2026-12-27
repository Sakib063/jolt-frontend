import { useState } from 'react';

import { request } from '../api.js';

const RATINGS = [1, 2, 3, 4, 5];

const ReviewForm = ({ onSent }) => {
  const [rating, setRating] = useState(0);
  const [state, setState] = useState({ step: 'editing' });

  const submit = async (event) => {
    event.preventDefault();
    const { name, text } = Object.fromEntries(new FormData(event.currentTarget));
    setState({ step: 'sending' });
    try {
      await request('/reviews', { method: 'POST', body: { name, text, rating } });
      setState({ step: 'sent' });
      onSent();
    } catch (error) {
      setState({ step: 'editing', error: error.message });
    }
  };

  if (state.step === 'sent') {
    return (
      <p className="review-form" role="status">
        <strong>Thank you.</strong> Your review has been posted.
      </p>
    );
  }

  return (
    <form className="review-form" onSubmit={submit}>
      <h3>Write a review</h3>
      <fieldset className="rating">
        <legend>Your rating</legend>
        {RATINGS.map((value) => (
          <label key={value} className={value <= rating ? 'is-on' : undefined}>
            <input
              type="radio"
              name="rating"
              value={value}
              required
              checked={rating === value}
              onChange={() => setRating(value)}
            />
            <span aria-hidden="true">★</span>
            <span className="visually-hidden">
              {value} {value === 1 ? 'star' : 'stars'}
            </span>
          </label>
        ))}
      </fieldset>
      <label>
        Your name
        <input name="name" required maxLength={60} autoComplete="name" />
      </label>
      <label>
        Your review
        <textarea name="text" required maxLength={600} rows={4} />
      </label>
      <p className="hint">Your name and review will be public.</p>
      {state.error && (
        <p className="form-error" role="alert">
          {state.error}
        </p>
      )}
      <button className="button" disabled={state.step === 'sending'}>
        {state.step === 'sending' ? 'Sending…' : 'Send review'}
      </button>
    </form>
  );
};

export default ReviewForm;
