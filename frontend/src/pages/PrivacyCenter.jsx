import React from 'react';
import { ShieldCheck, Info } from 'lucide-react';
import { getPrivacy } from '../services/api.js';
import { useEffect, useState } from 'react';

function PrivacyCenter() {
  const [privacy, setPrivacy] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    getPrivacy()
      .then(setPrivacy)
      .catch((e) => setError(e.message));
  }, []);

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-100">Privacy Center</h2>
      {error && <p className="text-red-400">{error}</p>}
      {privacy && (
        <ul className="list-disc list-inside text-gray-300 space-y-2">
          <li><strong>Client‑side processing:</strong> {privacy.client_side_processing ? 'Enabled' : 'Disabled'}</li>
          <li><strong>Document uploads disabled:</strong> {privacy.document_uploads_disabled ? 'Yes' : 'No'}</li>
          <li><strong>Raw PII storage disabled:</strong> {privacy.raw_pii_storage_disabled ? 'Yes' : 'No'}</li>
          <li><strong>External AI processing disabled:</strong> {privacy.external_ai_processing_disabled ? 'Yes' : 'No'}</li>
        </ul>
      )}
      <div className="mt-4">
        <h3 className="text-lg font-medium text-gray-200">Data‑flow diagram</h3>
        <pre className="bg-gray-800 p-4 rounded whitespace-pre-wrap">
USER DOCUMENT → Browser Input → Local PII Detection → Entity Classification → Redaction Engine → Sanitized Output → Local Download
(Only privacy‑safe audit metadata may be sent to backend)
        </pre>
      </div>
    </div>
  );
}

export default PrivacyCenter;
