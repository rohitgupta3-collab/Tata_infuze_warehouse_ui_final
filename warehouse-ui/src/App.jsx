import AddMedicineForm from './components/AddMedicineForm';
import Orders from './components/Orders';
import ActiveOrders from './components/ActiveOrders';
import APITester from './components/APITester';
import DebugPanel from './components/DebugPanel';

export default function App() {
  return (
    <div style={{ margin: 24, fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Arial' }}>
      <h2>SmartBins Warehouse</h2>
      <div style={{ display: 'grid', gap: 16, gridTemplateColumns: '1fr' }}>
        <DebugPanel />
        <APITester />
        <AddMedicineForm />
        <Orders />
        <ActiveOrders />
      </div>
    </div>
  );
}
