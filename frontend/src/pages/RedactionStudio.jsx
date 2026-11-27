import React, { useState } from 'react';
import { detectPII } from '../engine/detector.js';
import { redact } from '../engine/redactor.js';
import Button from '../components/Button.jsx';

function RedactionStudio() {
  const [input, setInput] = useState('');
  const [mode, setMode] = useState('full'); // full | partial | pseudo
  const [output, setOutput] = useState('');
  const [detections, setDetections] = useState([]);

  const run = () => {
    const det = detectPII(input);
    setDetections(det);
    const sanitized = redact(input, det, mode === 'full' ? 'full' : mode === 'partial' ? 'partial' : 'pseudo');
    setOutput(sanitized);
  };

  const download = () => {
    const blob = new Blob([output], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sanitized.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-100">Redaction Studio</h2>
      <div className="flex space-x-4">
        <select
          className="p-2 bg-gray-800 text-gray-100 rounded"
          value={mode}
          onChange={(e) => setMode(e.target.value)}
        >
          <option value="full">Full Masking</option>
          <option value="partial">Partial Masking</option>
          <option value="pseudo">Pseudonymization</option>
        </select>
        <Button onClick={run}>Process</Button>
        <Button onClick={download} disabled={!output}>Download</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <textarea
          className="w-full h-64 p-2 bg-gray-800 text-gray-100 rounded"
          placeholder="Paste original document..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <textarea
          className="w-full h-64 p-2 bg-gray-800 text-gray-100 rounded"
          placeholder="Sanitized output will appear here..."
          value={output}
          readOnly
        />
      </div>
      {detections.length > 0 && (
        <div>
          <h3 className="text-lg font-medium text-gray-200">Detections ({detections.length})</h3>
          <ul className="list-disc list-inside text-gray-300">
            {detections.map((d, i) => (
              <li key={i}>{d.type}: "{d.value}" {d.valid ? '' : '(invalid)'}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default RedactionStudio;
