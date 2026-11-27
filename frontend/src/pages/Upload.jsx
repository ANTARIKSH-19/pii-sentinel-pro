import React, { useState } from 'react';
import { getConfig } from '../services/api.js';
import Button from '../components/Button.jsx';

function Upload() {
  const [file, setFile] = useState(null);
  const [error, setError] = useState(null);
  const [config, setConfig] = useState(null);

  // Load config once to get max size / allowed extensions
  React.useEffect(() => {
    getConfig()
      .then(setConfig)
      .catch((e) => setError(e.message));
  }, []);

  const handleDrop = (e) => {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    validateAndSet(f);
  };

  const handleChange = (e) => {
    const f = e.target.files[0];
    validateAndSet(f);
  };

  const validateAndSet = (f) => {
    if (!f) return;
    const allowed = config?.supported_file_types || ['txt', 'csv'];
    const ext = f.name.split('.').pop().toLowerCase();
    if (!allowed.includes(ext)) {
      setError(`Unsupported file type .${ext}`);
      return;
    }
    if (f.size > (config?.max_file_size_mb || 5) * 1024 * 1024) {
      setError(`File size exceeds ${config?.max_file_size_mb || 5} MB`);
      return;
    }
    setError(null);
    setFile(f);
  };

  const loadSample = () => {
    const sample = `Customer Name: Rahul Sharma\nEmail: rahul.sharma@gmail.com\nPhone: +91 9876543210\nPAN: ABCDE1234F\nAadhaar: 2345 6789 0123\nIP: 192.168.1.100\nCredit Card: 4111 1111 1111 1111`;
    const blob = new Blob([sample], { type: 'text/plain' });
    const fakeFile = new File([blob], 'sample.txt', { type: 'text/plain' });
    setFile(fakeFile);
    setError(null);
  };

  const readFileText = async (f) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(reader.error);
      reader.readAsText(f);
    });
  };

  const [content, setContent] = useState('');

  const handleLoad = async () => {
    if (!file) return;
    try {
      const txt = await readFileText(file);
      setContent(txt);
    } catch (e) {
      setError('Failed to read file');
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-100">Document Upload</h2>
      <div
        className="border-2 border-dashed border-gray-600 p-8 text-center rounded hover:bg-gray-800"
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
      >
        {file ? (
          <p>{file.name} ({(file.size / 1024).toFixed(1)} KB)</p>
        ) : (
          <p>Drag & drop a TXT/CSV file here or click to select</p>
        )}
        <input type="file" accept=".txt,.csv" onChange={handleChange} className="mt-2" />
      </div>
      <Button onClick={loadSample}>Load Sample Data</Button>
      <Button onClick={handleLoad} disabled={!file}>Read File</Button>
      {error && <p className="text-red-400">{error}</p>}
      {content && (
        <textarea
          className="w-full h-48 p-2 bg-gray-800 text-gray-100 rounded mt-4"
          value={content}
          readOnly
        />
      )}
    </div>
  );
}

export default Upload;
