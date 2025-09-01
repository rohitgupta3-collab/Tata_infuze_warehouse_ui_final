import { useState } from 'react';
import { addOrUpdateMedicine, listOrders, processOrder, listActiveOrders, completeOrder } from '../api';

export default function DebugPanel() {
  const [debugOutput, setDebugOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const runTest = async (testName, testFunction) => {
    setLoading(true);
    setDebugOutput(prev => prev + `\n\n=== ${testName} ===\n`);
    
    try {
      const result = await testFunction();
      setDebugOutput(prev => prev + `Success: ${JSON.stringify(result, null, 2)}\n`);
    } catch (error) {
      setDebugOutput(prev => prev + `Error: ${error.message}\n`);
      console.error(`${testName} failed:`, error);
    } finally {
      setLoading(false);
    }
  };

  const tests = {
    'Test Add Medicine': () => addOrUpdateMedicine({
      name: 'Test Medicine',
      bin: 'A1',
      qty: 5
    }),
    'Test List Orders': () => listOrders(),
    'Test List Active Orders': () => listActiveOrders(),
    'Test Process Order (sample ID)': () => processOrder('68b5a6f6f9cff126a2bc6c43'),
    'Test Complete Order (sample ID)': () => completeOrder('68b5a6f6f9cff126a2bc6c43')
  };

  return (
    <div style={{ border: '1px solid #orange', padding: 16, borderRadius: 8, backgroundColor: '#fff8f0' }}>
      <h3>🐛 Debug Panel</h3>
      <div style={{ marginBottom: 16 }}>
        {Object.entries(tests).map(([testName, testFunc]) => (
          <button
            key={testName}
            onClick={() => runTest(testName, testFunc)}
            disabled={loading}
            style={{ margin: 4, padding: '4px 8px', fontSize: '12px' }}
          >
            {testName}
          </button>
        ))}
        <button 
          onClick={() => setDebugOutput('')} 
          style={{ margin: 4, padding: '4px 8px', fontSize: '12px', backgroundColor: '#ff6b6b', color: 'white' }}
        >
          Clear
        </button>
      </div>
      
      <div style={{ marginBottom: 8 }}>
        <strong>API Base URL:</strong> {import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'}
      </div>
      
      {loading && <p style={{ color: 'orange' }}>Running test...</p>}
      
      <textarea
        value={debugOutput}
        readOnly
        style={{
          width: '100%',
          height: '300px',
          fontFamily: 'monospace',
          fontSize: '12px',
          border: '1px solid #ccc',
          padding: 8
        }}
        placeholder="Debug output will appear here..."
      />
    </div>
  );
}
