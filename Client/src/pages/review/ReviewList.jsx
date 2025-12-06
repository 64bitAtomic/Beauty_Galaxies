import React, { useEffect, useState } from 'react';
import AddReviewForm from './AddReviewForm';

function ReviewCard({ r, onVote }) {
  return (
    <div className="review-card" style={{border:'1px solid #2b2b2b', padding:12, borderRadius:8, marginBottom:12}}>
      <div style={{display:'flex', justifyContent:'space-between'}}>
        <div>
          <strong>{r.user.name}</strong>
          {r.isVerified && <span style={{marginLeft:8, color:'#2ecc71'}}>✓ Verified</span>}
          <div style={{marginTop:6}}>{'★'.repeat(r.rating)}{'☆'.repeat(5-r.rating)}</div>
        </div>
        <div style={{textAlign:'right'}}>{new Date(r.createdAt).toLocaleDateString()}</div>
      </div>
      {r.title && <h4 style={{margin:'8px 0'}}>{r.title}</h4>}
      <div style={{whiteSpace:'pre-wrap'}}>{r.comment}</div>
      <div style={{marginTop:8, display:'flex', gap:12}}>
        <button onClick={()=>onVote(r.id, true)}>Helpful ({r.helpfulCount})</button>
        <button onClick={()=>onVote(r.id, false)}>Not helpful ({r.notHelpfulCount})</button>
      </div>
    </div>
  );
}

export default function ReviewList({ serviceProviderPageId, currentUser }) {
  const [reviews, setReviews] = useState([]);
  const [sort, setSort] = useState('recent');
  const [page, setPage] = useState(1);

  const fetchReviews = () => {
    fetch(`http://localhost:5000/api/reviews?serviceProviderPageId=${serviceProviderPageId}&sort=${sort}&page=${page}&limit=10`)
      .then(r=>r.json())
      .then(data => {
        setReviews(data.reviews || []);
      });
  };

  useEffect(() => { fetchReviews(); }, [serviceProviderPageId, sort, page]);

  const onVote = async (reviewId, isHelpful) => {
    // optimistic UI: immediate refetch is simplest
    await fetch(`http://localhost:5000/api/reviews/${reviewId}/helpful`, {
      method: 'POST', headers: {'content-type':'application/json'},
      body: JSON.stringify({ isHelpful })
    });
    fetchReviews();
  };

  return (
    <div>
      <div style={{display:'flex', justifyContent:'space-between', marginBottom:10}}>
        <div>
          <label>Sort: </label>
          <select value={sort} onChange={e=>{setSort(e.target.value); setPage(1);}}>
            <option value="recent">Most recent</option>
            <option value="top">Top reviews</option>
            <option value="low">Lowest rating</option>
          </select>
        </div>
      </div>

      <AddReviewForm serviceProviderPageId={serviceProviderPageId} currentUser={currentUser} onPosted={fetchReviews} />

      <div style={{marginTop:16}}>
        {reviews.length===0 ? <div>No reviews yet</div> : reviews.map(r => (
          <ReviewCard key={r.id} r={r} onVote={onVote} />
        ))}
      </div>

      <div style={{marginTop:12, display:'flex', gap:8}}>
        <button onClick={()=>setPage(p=>Math.max(1,p-1))}>Prev</button>
        <div>Page {page}</div>
        <button onClick={()=>setPage(p=>p+1)}>Next</button>
      </div>
    </div>
  );
}
