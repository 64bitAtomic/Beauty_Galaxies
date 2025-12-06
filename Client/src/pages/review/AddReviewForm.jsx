import React, { useState } from 'react';

/**
 * props:
 * - serviceProviderPageId
 * - currentUser { id, name, ... }
 * - bookingId? (optional) -> include if user has a completed booking to be marked verified
 * - onPosted() callback
 */
export default function AddReviewForm({ serviceProviderPageId, currentUser, bookingId=null, onPosted }) {
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const limit = 1000;

  const submit = async (e) => {
    e.preventDefault();
    if (!currentUser) return alert('Login required');
    if (comment.trim().length < 5) return alert('Comment too short (min 5 chars)');
    if (comment.length > limit) return alert('Comment exceeds limit');

    setSubmitting(true);
    try {
      const body = {
        serviceProviderPageId,
        bookingId,
        rating,
        title,
        comment
      };
      const r = await fetch('http://localhost:5000/api/reviews', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body)
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || 'Failed');
      setRating(5); setTitle(''); setComment('');
      onPosted && onPosted();
    } catch (err) {
      console.error(err);
      alert(err.message || 'Error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={submit} style={{border:'1px solid #2b2b2b', padding:12, borderRadius:8, marginBottom:12}}>
      <div style={{display:'flex', gap:12, alignItems:'center'}}>
        <div>
          <label>Rating</label>
          <select value={rating} onChange={e=>setRating(Number(e.target.value))}>
            {[5,4,3,2,1].map(n => <option key={n} value={n}>{n} ★</option>)}
          </select>
        </div>
        <div style={{flex:1}}>
          <input placeholder="Title (optional)" value={title} onChange={e=>setTitle(e.target.value)} maxLength={200} style={{width:'100%'}} />
        </div>
      </div>

      <div style={{marginTop:8}}>
        <textarea placeholder="Write your review..." value={comment} onChange={e=>setComment(e.target.value)} rows={5} maxLength={limit} style={{width:'100%'}} />
        <div style={{textAlign:'right', fontSize:12}}>{comment.length}/{limit}</div>
      </div>

      <div style={{marginTop:8}}>
        <button type="submit" disabled={submitting}>{submitting ? 'Posting...' : 'Post review'}</button>
      </div>
    </form>
  );
}
