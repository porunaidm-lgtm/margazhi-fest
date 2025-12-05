import React from "react";

export default function PerformerCard({ perf }){
  return (
    <div className="performer-card-grid">
      <img src={perf.image} alt={perf.name} />
      <div className="perf-name">{perf.name}</div>
      {perf.title && <div className="perf-title">{perf.title}</div>}
      {perf.academy && <div className="perf-academy">{perf.academy}</div>}
    </div>
  );
}
