import React, { useEffect, useState } from 'react';
import axios from 'axios';

function PastResumesTable({ onSelectResume }) {
  const [resumes, setResumes] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/resumes').then((res) => setResumes(res.data));
  }, []);

  return (
    <table border="1">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>File</th>
          <th>Uploaded</th>
          <th>Details</th>
        </tr>
      </thead>
      <tbody>
        {resumes.map((r) => (
          <tr key={r.id}>
            <td>{r.name}</td>
            <td>{r.email}</td>
            <td>{r.file_name}</td>
            <td>{new Date(r.uploaded_at).toLocaleString()}</td>
            <td>
              <button onClick={() => axios.get(`http://localhost:5000/api/resumes/${r.id}`).then((res) => onSelectResume(res.data))}>
                View
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default PastResumesTable;
