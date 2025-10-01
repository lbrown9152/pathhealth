import React, { useState } from 'react';

function App() {
  const [prompt, setPrompt] = useState('');
  const [careplan, setCareplan] = useState('');

  const generateCarePlan = async () => {
    const response = await fetch((process.env.REACT_APP_API_BASE || "http://localhost:8000") + "/generate-careplan", {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt }),
    });
    const data = await response.json();
    setCareplan(data.careplan);
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1>PathHealth Demo</h1>
      <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Enter patient needs..." />
      <br/>
      <button onClick={generateCarePlan}>Generate Care Plan</button>
      <h2>AI Care Plan:</h2>
      <pre>{careplan}</pre>
    </div>
  );
}

export default App;
