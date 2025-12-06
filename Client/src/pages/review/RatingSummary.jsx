import React, { useEffect, useState } from 'react';

export default function RatingSummary({ serviceProviderPageId }) {
  const [summary, setSummary] = useState({ avgRating:0, totalReviews:0, distribution: {} });

  useEffect(() => {
    fetch(`http://localhost:5000/api/reviews/summary/${serviceProviderPageId}`)
      .then(r=>r.json())
      .then(setSummary)
      .catch(console.error);
  }, [serviceProviderPageId]);

  const pct = (n) => {
    const total = summary.totalReviews || 1;
    return Math.round((n/total)*100);
  };

  return (
    <div className="rating-summary card">
      <div style={{display:'flex', alignItems:'center', gap:16}}>
        <div>
          <div style={{fontSize:28, fontWeight:700}}>{(summary.avgRating || 0).toFixed(1)}</div>
          <div>Average Rating</div>
        </div>
        <div style={{flex:1}}>
          { [5,4,3,2,1].map(star => {
            const count = summary.distribution?.[String(star)] || 0;
            return (
              <div key={star} style={{display:'flex',alignItems:'center',gap:8}}>
                <div style={{width:40}}>{star}★</div>
                <div style={{flex:1, background:'#222', height:8, borderRadius:4, overflow:'hidden'}}>
                  <div style={{width: `${pct(count)}%`, height:'100%', background:'#c039dd'}}/>
                </div>
                <div style={{width:48, textAlign:'right'}}>{count}</div>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{marginTop:10}}>{summary.totalReviews} reviews</div>
    </div>
  );
}
