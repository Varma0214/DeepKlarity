import React, { useState } from 'react';
import axios from 'axios';
import ResumeDetails from './ResumeDetails';

function ResumeUploader() {
  const [file, setFile] = useState(null);
  const [analysis, setAnalysis] = useState(null);

  const handleUpload = async () => {
    if (!file) return alert('Please select a file');
    const formData = new FormData();
    formData.append('resume', file);

    try {
      const res = await axios.post('http://localhost:5000/api/resumes/upload', formData);
      setAnalysis(res.data);
    } catch (err) {
      alert('Upload failed');
    }
  };

  return (
    <div>
      <input type="file" accept="application/pdf" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={handleUpload}>Upload & Analyze</button>

      {analysis && <ResumeDetails resume={analysis} />}
    </div>
  );
}

export default ResumeUploader;
