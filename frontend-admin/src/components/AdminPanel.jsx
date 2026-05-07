import { useCallback, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import OrderCard from './OrderCard';

const API_BASE_URL = 'http://localhost:3000/api';

async function fetchOrderDetail(id) {
  const response = await fetch(`${API_BASE_URL}/pedidos/${id}`);
  if (!response.ok) {
    throw new Error(`No se pudo cargar el pedido ${id}`);
  }
  return response.json();
}

async function updateOrderStatus(id, estado) {
  const payload = { estado };
  const putResponse = await fetch(`${API_BASE_URL}/pedidos/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (putResponse.ok) {
    return putResponse.json();
  }

  const patchResponse = await fetch(`${API_BASE_URL}/pedidos/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const patchData = await patchResponse.json().catch(() => ({}));
  if (!patchResponse.ok) {
    throw new Error(patchData.error || 'No se pudo actualizar el estado.');
  }
  return patchData;
}

function AdminPanel() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [updatingOrderId, setUpdatingOrderId] = useState(null);

  const loadOrders = useCallback(async (background = false) => {
    if (background) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setError('');
    try {
      const response = await fetch(`${API_BASE_URL}/pedidos`);
      if (!response.ok) {
        throw new Error('No se pudo obtener la lista de pedidos.');
      }
      const summary = await response.json();
      const detailedOrders = await Promise.all(summary.map((order) => fetchOrderDetail(order.id)));
      setOrders(detailedOrders);
    } catch (loadError) {
      setError(loadError.message || 'Error inesperado al cargar pedidos.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadOrders(false);
  }, [loadOrders]);

  useEffect(() => {
    const interval = setInterval(() => {
      loadOrders(true);
    }, 5000);

    return () => clearInterval(interval);
  }, [loadOrders]);

  const handleUpdateStatus = async (orderId, estado) => {
    setUpdatingOrderId(orderId);
    try {
      await updateOrderStatus(orderId, estado);
      toast.success(`Pedido #${orderId} actualizado a "${estado}"`);
      await loadOrders(true);
    } catch (updateError) {
      toast.error(updateError.message || 'No fue posible actualizar el pedido.');
    } finally {
      setUpdatingOrderId(null);
    }
  };

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6">
      <section className="mb-6 rounded-3xl bg-slate-900 p-6 text-white shadow-panel">
        <p className="text-sm uppercase tracking-wider text-slate-300">Panel administrador</p>
        <h1 className="mt-1 text-3xl font-bold">Gestion de pedidos en tiempo real</h1>
        <p className="mt-2 text-sm text-slate-300">
          Actualizacion automatica cada 5 segundos.
          {refreshing ? ' Sincronizando...' : ' Sistema sincronizado.'}
        </p>
      </section>

      {loading && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500 shadow-panel">
          Cargando pedidos...
        </div>
      )}

      {!loading && error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm font-medium text-red-700 shadow-panel">
          {error}
        </div>
      )}

      {!loading && !error && (
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {orders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              isUpdating={updatingOrderId === order.id}
              onUpdateStatus={handleUpdateStatus}
            />
          ))}
        </section>
      )}
    </main>
  );
}

export default AdminPanel;
