import { useState } from 'react';
import api from '../services/api';

export default function ReviewForm({ hijabId }) {
  const [rating, setRating] = useState('');
  const [comment, setComment] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post(`/reviews/${hijabId}`, { rating, comment });
    setRating('');
    setComment('');
    alert('Review added!');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Leave a Review</h3>
      <input
        type="number"
        placeholder="Rating"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
      />
      <textarea
        placeholder="Comment"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />
      <button type="submit">Submit</button>
    </form>
  );
}
