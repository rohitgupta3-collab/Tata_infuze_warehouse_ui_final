import { useState } from 'react';

export default function APITester() {
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const testAPI = async (endpoint) => {
    setLoading(true);
    setResult('');
    try {
      const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';
      const response = await fetch(`${baseUrl}${endpoint}`);
      const data = await response.text();
      setResult(`Status: ${response.status}\n${data}`);
    } catch (error) {
      setResult(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ border: '1px solid #ddd', padding: 16, borderRadius: 8, marginBottom: 16 }}>
      <h3>API Tester</h3>
      <div style={{ marginBottom: 8 }}>
        <button onClick={() => testAPI('/')} disabled={loading}>Test Root</button>
        <button onClick={() => testAPI('/orders')} disabled={loading} style={{ marginLeft: 8 }}>Test Orders</button>
        <button onClick={() => testAPI('/active-orders')} disabled={loading} style={{ marginLeft: 8 }}>Test Active Orders</button>
      </div>
      {loading && <p>Testing...</p>}
      {result && (
        <pre style={{ background: '#f6f8fa', padding: 12, fontSize: '12px', overflow: 'auto' }}>
          {result}
        </pre>
      )}
    </div>
  );
}
