import React, { useState } from 'react';
import { detectPII } from '../engine/detector.js';
import { Button } from '../components/Button.jsx';

function Scanner() {
  const [input, setInput] = useState('');
  const [detections, setDetections] = useState([]);
  const [error, setError] = useState(null);

  const runScan = () => {
    try {
      const result = detectPII(input);
      setDetections(result);
      setError(null);
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-100">PII Scanner</h2>
      <textarea
        className="w-full h-48 p-2 bg-gray-800 text-gray-100 rounded"
        placeholder="Paste text here..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button
        className="px-4 py-2 bg-indigo-600 rounded hover:bg-indigo-500"
        onClick={runScan}
      >
        Scan for PII
      </button>
      {error && <p className="text-red-400">{error}</p>}
      {detections.length > 0 && (
        <div className="mt-4">
          <h3 className="text-lg font-medium text-gray-200">Detections ({detections.length})</h3>
          <ul className="list-disc list-inside text-gray-300">
            {detections.map((d, i) => (
              <li key={i}>
                <span className="font-medium">{d.type}</span>: "{d.value}" {d.valid ? '' : '(invalid)'}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default Scanner;
