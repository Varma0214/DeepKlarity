import React from 'react';

function ResumeDetails({ resume, onClose }) {
  return (
    <div className="modal">
      {onClose && <button onClick={onClose}>Close</button>}
      <h2>{resume.name}</h2>
      <p><b>Email:</b> {resume.email}</p>
      <p><b>Phone:</b> {resume.phone}</p>
      <p><b>Summary:</b> {resume.summary}</p>
      <p><b>Rating:</b> {resume.resume_rating}/10</p>
      <p><b>Improvement Areas:</b> {resume.improvement_areas}</p>

      <h3>Technical Skills</h3>
      <ul>{resume.technical_skills?.map((s, i) => <li key={i}>{s}</li>)}</ul>

      <h3>Soft Skills</h3>
      <ul>{resume.soft_skills?.map((s, i) => <li key={i}>{s}</li>)}</ul>
    </div>
  );
}

export default ResumeDetails;
