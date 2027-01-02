import React from 'react';
export default function SectionHeading({ kicker, title, detail, id }) {
  return (
    <div className="section-heading" id={id}>
      <div>
        <div className="section-kicker"><span /> {kicker}</div>
        <h2>{title}</h2>
      </div>
      {detail && <p>{detail}</p>}
    </div>
  );
}

