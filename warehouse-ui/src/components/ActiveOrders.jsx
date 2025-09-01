import { useEffect, useState } from 'react';
import { listActiveOrders, completeOrder } from '../api';

export default function ActiveOrders() {
  const [active, setActive] = useState([]);
  const [loading, setLoading] = useState(false);
  const [completingId, setCompletingId] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  const load = async () => {
    setLoading(true);
    setErr('');
    try {
      const data = await listActiveOrders();
      console.log('Active orders data received:', data);
      setActive(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error('Failed to fetch active orders:', e);
      setErr(e.message || 'Failed to fetch active orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleComplete = async (id) => {
    if (!id) return;
    console.log('Completing order:', id);
    setCompletingId(id);
    setErr('');
    setMsg('');
    try {
      const res = await completeOrder(id);
      console.log('Complete order response:', res);
      setMsg(res.message || 'Order completed');
      await load(); // Reload active orders
    } catch (e) {
      console.error('Failed to complete order:', e);
      setErr(e.message || 'Failed to complete order');
    } finally {
      setCompletingId('');
    }
  };

  return (
    <div style={{ border: '1px solid #ddd', padding: 16, borderRadius: 8 }}>
      <h3>Active Orders</h3>
      <button onClick={load} disabled={loading} style={{ marginBottom: 8 }}>
        {loading ? 'Refreshing...' : 'Refresh'}
      </button>

      {err && <p style={{ color: 'red' }}>Error: {err}</p>}
      {msg && <p style={{ color: 'green' }}>{msg}</p>}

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
          {(active || []).map((o) => (
            <tr key={o._id}>
              <td style={{ fontFamily: 'monospace', fontSize: '12px' }}>{o._id}</td>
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
                <button
                  onClick={() => handleComplete(o._id)}
                  disabled={completingId === o._id}
                >
                  {completingId === o._id ? 'Completing...' : 'Complete'}
                </button>
              </td>
            </tr>
          ))}
          {(!active || active.length === 0) && (
            <tr>
              <td colSpan={6}><em>No active orders</em></td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
