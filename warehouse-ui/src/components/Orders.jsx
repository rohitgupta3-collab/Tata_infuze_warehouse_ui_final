import { useEffect, useState } from 'react';
import { listOrders, processOrder } from '../api';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loadingList, setLoadingList] = useState(false);
  const [processingId, setProcessingId] = useState('');
  const [processing, setProcessing] = useState(false);
  const [message, setMessage] = useState('');
  const [err, setErr] = useState('');

  const load = async () => {
    setLoadingList(true);
    setErr('');
    try {
      const data = await listOrders();
      console.log('Orders data received:', data);
      setOrders(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error('Failed to fetch orders:', e);
      setErr(e.message || 'Failed to fetch orders');
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleProcess = async (id) => {
    if (!id) return;
    console.log('Processing order:', id);
    setProcessing(true);
    setMessage('');
    setErr('');
    try {
      const res = await processOrder(id);
      console.log('Process order response:', res);
      setMessage(res.message || 'Order processed');
      await load(); // Reload orders
    } catch (e) {
      console.error('Failed to process order:', e);
      setErr(e.message || 'Failed to process');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div style={{ border: '1px solid #ddd', padding: 16, borderRadius: 8 }}>
      <h3>Orders</h3>

      <div style={{ marginBottom: 8 }}>
        <input
          placeholder="Order ID (Mongo _id)"
          value={processingId}
          onChange={(e) => setProcessingId(e.target.value)}
          style={{ marginRight: 8 }}
        />
        <button onClick={() => handleProcess(processingId)} disabled={processing || !processingId}>
          {processing ? 'Processing...' : 'Process Order by ID'}
        </button>
      </div>

      <button onClick={load} disabled={loadingList} style={{ marginBottom: 8 }}>
        {loadingList ? 'Refreshing...' : 'Refresh Orders'}
      </button>

      {err && <p style={{ color: 'red' }}>Error: {err}</p>}
      {message && <p style={{ color: 'green' }}>{message}</p>}

      <table width="100%" border="1" cellPadding="6" style={{ borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>_id</th>
            <th>Status</th>
            <th>Colour</th>
            <th>Bins</th>
            <th>Items</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {(orders || []).map((o, idx) => (
            <tr key={o._id || idx}>
              <td style={{ fontFamily: 'monospace', fontSize: '12px' }}>
                {o._id ? (
                  <div>
                    <div>{o._id}</div>
                    <button 
                      onClick={() => setProcessingId(o._id)}
                      style={{ fontSize: '10px', padding: '2px 4px', marginTop: '2px' }}
                    >
                      Copy to input
                    </button>
                  </div>
                ) : (
                  <em>not provided</em>
                )}
              </td>
              <td>{o.status}</td>
              <td>{o.colour || '-'}</td>
              <td>{Array.isArray(o.bins) ? o.bins.join(', ') : '-'}</td>
              <td>
                {Array.isArray(o.items)
                  ? o.items.map((it, i) => (
                      <div key={i}>
                        {it.medicine_name} x {it.quantity}
                      </div>
                    ))
                  : '-'}
              </td>
              <td>
                <button disabled={!o._id || processing} onClick={() => handleProcess(o._id)}>
                  Process
                </button>
              </td>
            </tr>
          ))}
          {(!orders || orders.length === 0) && (
            <tr>
              <td colSpan={6}><em>No orders</em></td>
            </tr>
          )}
        </tbody>
      </table>

      <p style={{ marginTop: 8, color: '#555' }}>
        Note: If /orders does not include _id, paste the ID manually above.
      </p>
    </div>
  );
}
