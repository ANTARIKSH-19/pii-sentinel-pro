import React, { useEffect, useState } from 'react';
import { getAuditEvents } from '../services/api.js';
import Button from '../components/Button.jsx';

function AuditCenter() {
  const [events, setEvents] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    getAuditEvents()
      .then((data) => setEvents(data.items))
      .catch((e) => setError(e.message));
  }, []);

  const clearAudit = async () => {
    // For simplicity we'll just reload page after clearing on backend (not implemented yet)
    // In a real app you'd call a DELETE endpoint.
    alert('Clear functionality not implemented in this demo.');
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-100">Audit Center</h2>
      {error && <p className="text-red-400">{error}</p>}
      <Button onClick={clearAudit}>Clear Audit History</Button>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-gray-800 rounded">
          <thead>
            <tr className="text-left">
              <th className="p-2">Timestamp</th>
              <th className="p-2">Session ID</th>
              <th className="p-2">Event Type</th>
              <th className="p-2">Details</th>
            </tr>
          </thead>
          <tbody>
            {events.map((e) => (
              <tr key={e.id} className="border-t border-gray-700">
                <td className="p-2 text-sm">{new Date(e.timestamp).toLocaleString()}</td>
                <td className="p-2 text-sm">{e.session_id}</td>
                <td className="p-2 text-sm">{e.event_type}</td>
                <td className="p-2 text-sm">
                  <pre className="whitespace-pre-wrap">{JSON.stringify(e.details, null, 2)}</pre>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AuditCenter;
