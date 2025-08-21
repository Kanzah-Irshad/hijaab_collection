
// import { useState, useEffect } from 'react';
// import api from '../services/api'; // axios with baseURL & token
// import './Home.css';

// const hijabStyles = [
//   { id: 'hijab1', name: 'Elegant Silk Hijab', image: '/images/silk.jpg' },
//   { id: 'hijab2', name: 'Casual Cotton Hijab', image: '/images/cotton.jpg' },
//   { id: 'hijab3', name: 'Sporty Hijab', image: '/images/sporty.jpg' },
// ];

// export default function Home({ user }) {
//   const [reviews, setReviews] = useState({});
//   const [newReview, setNewReview] = useState({}); 
//   const [editingReview, setEditingReview] = useState(null);
//   const [editData, setEditData] = useState({ rating: '', comment: '' });

//   useEffect(() => {
//     hijabStyles.forEach(async (h) => {
//       try {
//         const res = await api.get(`/reviews/hijab/${h.id}`);
//         setReviews(prev => ({ ...prev, [h.id]: res.data }));
//       } catch (e) {
//         console.error(e);
//       }
//     });
//   }, []);

//   const handleChange = (hijabId, field, val) => {
//     setNewReview(prev => ({
//       ...prev,
//       [hijabId]: { ...prev[hijabId], [field]: val }
//     }));
//   };

//   const submitReview = async (hijabId) => {
//     if (!user) return alert('Please login to add a review');
//     const review = newReview[hijabId];
//     if (!review?.rating || !review?.comment) return alert('Fill rating and comment');

//     try {
//       await api.post('/reviews', {
//         hijab: hijabId,
//         rating: Number(review.rating),
//         text: review.comment,
//       });
//       const res = await api.get(`/reviews/hijab/${hijabId}`);
//       setReviews(prev => ({ ...prev, [hijabId]: res.data }));
//       setNewReview(prev => ({ ...prev, [hijabId]: { rating: '', comment: '' } }));
//     } catch {
//       alert('Failed to submit review');
//     }
//   };

//   const startEditing = (review) => {
//     setEditingReview(review._id);
//     setEditData({ rating: review.rating, comment: review.text });
//   };

//   const handleEditChange = (field, val) => {
//     setEditData(prev => ({ ...prev, [field]: val }));
//   };

//   const cancelEditing = () => {
//     setEditingReview(null);
//     setEditData({ rating: '', comment: '' });
//   };

//   const submitEdit = async (reviewId, hijabId) => {
//     if (!editData.rating || !editData.comment) return alert('Fill rating and comment');
//     try {
//       await api.put(`/reviews/${reviewId}`, {
//         rating: Number(editData.rating),
//         text: editData.comment,
//       });
//       const res = await api.get(`/reviews/hijab/${hijabId}`);
//       setReviews(prev => ({ ...prev, [hijabId]: res.data }));
//       cancelEditing();
//     } catch {
//       alert('Failed to update review');
//     }
//   };

// //   const deleteReview = async (reviewId, hijabId) => {
// //     if (!window.confirm("Are you sure you want to delete this review?")) return;
// //     try {
// //       await api.delete(`/reviews/${reviewId}`);
// //       const res = await api.get(`/reviews/hijab/${hijabId}`);
// //       setReviews(prev => ({ ...prev, [hijabId]: res.data }));
// //     } catch {
// //       alert('Failed to delete review');
// //     }
// //   };
// const deleteReview = async (reviewId, hijabId) => {
//   if (!window.confirm("Are you sure you want to delete this review?")) return;
//   try {
//     console.log('Deleting review:', reviewId);
//     const res = await api.delete(`/reviews/${reviewId}`);
//     console.log('Delete response:', res);
//     // refresh reviews
//     const refreshed = await api.get(`/reviews/hijab/${hijabId}`);
//     setReviews(prev => ({ ...prev, [hijabId]: refreshed.data }));
//   } catch (error) {
//     console.error('Delete review failed:', error);
//     alert('Failed to delete review');
//   }
// };


//   return (
//     <div className="container">
//       <h1 className="page-title">Hijab Gallery</h1>
//       {hijabStyles.map(({ id, name, image }) => (
//         <div key={id} className="hijab-card">
//           <h2 className="hijab-name">{name}</h2>
//           <img src={image} alt={name} className="hijab-image" />
//           <h3 className="reviews-title">Reviews:</h3>

//           <ul className="reviews-list">
//             {(reviews[id] || []).map(r => (
//               <li key={r._id} className="review-item">
//                 <b className="review-author">{r.user?.name || 'Anonymous'}</b>:{' '}
//                 {editingReview === r._id ? (
//                   <div className="edit-form">
//                     <select
//                       className="select-rating"
//                       value={editData.rating}
//                       onChange={e => handleEditChange('rating', e.target.value)}
//                     >
//                       {[1, 2, 3, 4, 5].map(n => (
//                         <option key={n} value={n}>{n}</option>
//                       ))}
//                     </select>
//                     <textarea
//                       rows={3}
//                       className="textarea-comment"
//                       value={editData.comment}
//                       onChange={e => handleEditChange('comment', e.target.value)}
//                     />
//                     <div className="button-group">
//                       <button className="btn btn-save" onClick={() => submitEdit(r._id, id)}>Save</button>
//                       <button className="btn btn-cancel" onClick={cancelEditing}>Cancel</button>
//                     </div>
//                   </div>
//                 ) : (
//                   <>
//                     <span className="review-rating">{r.rating}⭐</span> — <span className="review-text">{r.text}</span>
//                     {user && r.user && r.user._id === user.id && (
//                       <div className="review-actions">
//                         <button className="btn btn-edit" onClick={() => startEditing(r)}>Edit</button>
//                         <button className="btn btn-delete" onClick={() => deleteReview(r._id, id)}>Delete</button>
//                       </div>
//                     )}
//                   </>
//                 )}
//               </li>
//             ))}
//           </ul>

//           {user ? (
//             <div className="new-review-form">
//               <select
//                 className="select-rating"
//                 value={newReview[id]?.rating || ''}
//                 onChange={e => handleChange(id, 'rating', e.target.value)}
//               >
//                 <option value="">Rate</option>
//                 {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n}</option>)}
//               </select>
//               <textarea
//                 rows={3}
//                 className="textarea-comment"
//                 placeholder="Write comment"
//                 value={newReview[id]?.comment || ''}
//                 onChange={e => handleChange(id, 'comment', e.target.value)}
//               />
//               <button className="btn btn-submit" onClick={() => submitReview(id)}>Submit Review</button>
//             </div>
//           ) : (
//             <p className="login-prompt">Please login to review.</p>
//           )}
//         </div>
//       ))}
//     </div>
//   );
// }




import { useState, useEffect } from 'react';
import api from '../services/api'; // axios instance with baseURL & token
import './Home.css';

const hijabStyles = [
  { id: 'hijab1', name: 'Elegant Silk Hijab', image: '/images/silk.jpg' },
  { id: 'hijab2', name: 'Casual Cotton Hijab', image: '/images/cotton.jpg' },
  { id: 'hijab3', name: 'Sporty Hijab', image: '/images/sporty.jpg' },
];

export default function Home({ user }) {
  const [reviews, setReviews] = useState({});
  const [newReview, setNewReview] = useState({});
  const [editingReview, setEditingReview] = useState(null);
  const [editData, setEditData] = useState({ rating: '', comment: '' });

  // Load reviews for all hijab styles on mount
  useEffect(() => {
    hijabStyles.forEach(async (h) => {
      try {
        const res = await api.get(`/reviews/hijab/${h.id}`);
        setReviews((prev) => ({ ...prev, [h.id]: res.data }));
      } catch (e) {
        console.error('Error loading reviews for', h.id, e);
      }
    });
  }, []);

  // Handle new review inputs per hijab
  const handleChange = (hijabId, field, val) => {
    setNewReview((prev) => ({
      ...prev,
      [hijabId]: { ...prev[hijabId], [field]: val },
    }));
  };

  // Submit new review
  const submitReview = async (hijabId) => {
    if (!user) return alert('Please login to add a review');
    const review = newReview[hijabId];
    if (!review?.rating || !review?.comment) return alert('Fill rating and comment');

    try {
      await api.post('/reviews', {
        hijab: hijabId,
        rating: Number(review.rating),
        text: review.comment,
      });
      // Refresh reviews list
      const res = await api.get(`/reviews/hijab/${hijabId}`);
      setReviews((prev) => ({ ...prev, [hijabId]: res.data }));
      setNewReview((prev) => ({ ...prev, [hijabId]: { rating: '', comment: '' } }));
    } catch (err) {
      alert('Failed to submit review');
      console.error('Submit review error:', err);
    }
  };

  // Start editing existing review
  const startEditing = (review) => {
    setEditingReview(review._id);
    setEditData({ rating: review.rating, comment: review.text });
  };

  // Handle editing form changes
  const handleEditChange = (field, val) => {
    setEditData((prev) => ({ ...prev, [field]: val }));
  };

  // Cancel editing
  const cancelEditing = () => {
    setEditingReview(null);
    setEditData({ rating: '', comment: '' });
  };

  // Submit edited review
  const submitEdit = async (reviewId, hijabId) => {
    if (!editData.rating || !editData.comment) return alert('Fill rating and comment');
    try {
      await api.put(`/reviews/${reviewId}`, {
        rating: Number(editData.rating),
        text: editData.comment,
      });
      // Refresh reviews list
      const res = await api.get(`/reviews/hijab/${hijabId}`);
      setReviews((prev) => ({ ...prev, [hijabId]: res.data }));
      cancelEditing();
    } catch (err) {
      alert('Failed to update review');
      console.error('Update review error:', err);
    }
  };

  // Delete a review
  const deleteReview = async (reviewId, hijabId) => {
    if (!window.confirm('Are you sure you want to delete this review?')) return;
    try {
      console.log('Deleting review:', reviewId);
      const res = await api.delete(`/reviews/${reviewId}`);
      console.log('Delete response:', res);
      // Refresh reviews list
      const refreshed = await api.get(`/reviews/hijab/${hijabId}`);
      setReviews((prev) => ({ ...prev, [hijabId]: refreshed.data }));
    } catch (error) {
      console.error('Delete review failed:', error);
      alert('Failed to delete review');
    }
  };

  return (
    <div className="container">
      <h1 className="page-title">Hijab Gallery</h1>
      {hijabStyles.map(({ id, name, image }) => (
        <div key={id} className="hijab-card">
          <h2 className="hijab-name">{name}</h2>
          <img src={image} alt={name} className="hijab-image" />
          <h3 className="reviews-title">Reviews:</h3>

          <ul className="reviews-list">
            {(reviews[id] || []).map((r) => (
              <li key={r._id} className="review-item">
                <b className="review-author">{r.user?.name || 'Anonymous'}</b>:{' '}
                {editingReview === r._id ? (
                  <div className="edit-form">
                    <select
                      className="select-rating"
                      value={editData.rating}
                      onChange={(e) => handleEditChange('rating', e.target.value)}
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                    <textarea
                      rows={3}
                      className="textarea-comment"
                      value={editData.comment}
                      onChange={(e) => handleEditChange('comment', e.target.value)}
                    />
                    <div className="button-group">
                      <button className="btn btn-save" onClick={() => submitEdit(r._id, id)}>
                        Save
                      </button>
                      <button className="btn btn-cancel" onClick={cancelEditing}>
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <span className="review-rating">{r.rating}⭐</span> —{' '}
                    <span className="review-text">{r.text}</span>
                    {user && r.user && r.user._id === user.id && (
                      <div className="review-actions">
                        <button className="btn btn-edit" onClick={() => startEditing(r)}>
                          Edit
                        </button>
                        <button className="btn btn-delete" onClick={() => deleteReview(r._id, id)}>
                          Delete
                        </button>
                      </div>
                    )}
                  </>
                )}
              </li>
            ))}
          </ul>

          {user ? (
            <div className="new-review-form">
              <select
                className="select-rating"
                value={newReview[id]?.rating || ''}
                onChange={(e) => handleChange(id, 'rating', e.target.value)}
              >
                <option value="">Rate</option>
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
              <textarea
                rows={3}
                className="textarea-comment"
                placeholder="Write comment"
                value={newReview[id]?.comment || ''}
                onChange={(e) => handleChange(id, 'comment', e.target.value)}
              />
              <button className="btn btn-submit" onClick={() => submitReview(id)}>
                Submit Review
              </button>
            </div>
          ) : (
            <p className="login-prompt">Please login to review.</p>
          )}
        </div>
      ))}
    </div>
  );
}
