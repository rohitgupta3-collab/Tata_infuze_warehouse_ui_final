import { useState } from 'react';
import { addOrUpdateMedicine } from '../api';

export default function AddMedicineForm() {
  const [form, setForm] = useState({ name: '', bin: '', qty: 1 });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState(null);
  const [error, setError] = useState('');

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({
      ...f,
      [name]: name === 'qty' ? Number(value) : value,
    }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setOutput(null);
    
    const payload = {
      name: form.name.trim(),
      bin: form.bin.trim(),
      qty: Number(form.qty) || 0,
    };
    
    console.log('Submitting medicine data:', payload);
    
    try {
      const res = await addOrUpdateMedicine(payload);
      setOutput(res);
      // Reset form on success
      setForm({ name: '', bin: '', qty: 1 });
    } catch (err) {
      console.error('Add medicine error:', err);
      setError(err.message || 'Request failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ border: '1px solid #ddd', padding: 16, borderRadius: 8 }}>
      <h3>Add / Update Medicine</h3>
      <form onSubmit={onSubmit}>
        <div>
          <label>Name</label><br />
          <input name="name" value={form.name} onChange={onChange} required />
        </div>
        <div>
          <label>Bin</label><br />
          <input name="bin" value={form.bin} onChange={onChange} required />
        </div>
        <div>
          <label>Quantity</label><br />
          <input name="qty" type="number" min="0" value={form.qty} onChange={onChange} required />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Saving...' : 'Save'}
        </button>
      </form>

      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {output && (
        <pre style={{ background: '#f6f8fa', padding: 12, marginTop: 12 }}>
          {JSON.stringify(output, null, 2)}
        </pre>
      )}
    </div>
  );
}
