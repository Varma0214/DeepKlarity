import React, { useState } from 'react';
import ResumeUploader from './components/ResumeUploader';
import PastResumesTable from './components/PastResumesTable';
import ResumeDetails from './components/ResumeDetails';

function App() {
  const [activeTab, setActiveTab] = useState('upload');
  const [selectedResume, setSelectedResume] = useState(null);

  return (
    <div className="app">
      <h1>📄 Resume Analyzer</h1>
      <div className="tabs">
        <button onClick={() => setActiveTab('upload')}>Live Analysis</button>
        <button onClick={() => setActiveTab('history')}>History</button>
      </div>

      {activeTab === 'upload' && <ResumeUploader />}
      {activeTab === 'history' && (
        <PastResumesTable onSelectResume={setSelectedResume} />
      )}

      {selectedResume && (
        <ResumeDetails resume={selectedResume} onClose={() => setSelectedResume(null)} />
      )}
    </div>
  );
}

export default App;
