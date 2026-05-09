import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { toast } from 'react-toastify';
import { getApiBaseUrl } from '../config';
import { getSocketSingleton } from '../services/socket';
import { playReadyChime } from '../utils/playReadyChime';

const STORAGE_KEY = 'pedido_qr_seguimiento';

const OrderStatusContext = createContext(null);

function loadTracking() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { trackedOrderId: null, estado: null };
    }
    const data = JSON.parse(raw);
    const id = Number(data?.id);
    if (Number.isInteger(id) && id >= 1) {
      return { trackedOrderId: id, estado: 'pendiente' };
    }
  } catch {
    /* ignorar */
  }
  return { trackedOrderId: null, estado: null };
}

export function OrderStatusProvider({ children }) {
  const [tracking, setTracking] = useState(() => loadTracking());
  const [socketConnected, setSocketConnected] = useState(false);
  const lastToastEstado = useRef(null);

  const { trackedOrderId, estado } = tracking;

  useEffect(() => {
    if (!trackedOrderId) {
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`${getApiBaseUrl()}/pedidos/${trackedOrderId}`);
        if (!res.ok) {
          throw new Error('fetch');
        }
        const pedido = await res.json();
        if (!cancelled) {
          setTracking((prev) => ({
            ...prev,
            estado: pedido.estado ?? 'pendiente',
          }));
        }
      } catch {
        if (!cancelled) {
          setTracking((prev) => ({ ...prev, estado: 'pendiente' }));
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [trackedOrderId]);

  useEffect(() => {
    if (!trackedOrderId) {
      return undefined;
    }

    const socket = getSocketSingleton();

    const onConnect = () => {
      setSocketConnected(true);
      socket.emit('join_pedido', trackedOrderId);
    };

    const onDisconnect = () => {
      setSocketConnected(false);
    };

    const onPedidoActualizado = (payload) => {
      if (!payload || Number(payload.pedidoId) !== Number(trackedOrderId)) {
        return;
      }
      setTracking((prev) => ({ ...prev, estado: payload.estado }));

      const { estado: nextEstado, mensaje } = payload;
      if (nextEstado !== 'preparando' && nextEstado !== 'listo') {
        return;
      }
      if (lastToastEstado.current === nextEstado) {
        return;
      }
      lastToastEstado.current = nextEstado;

      if (nextEstado === 'listo') {
        playReadyChime();
        toast.success(mensaje || 'Tu pedido está listo!', {
          toastId: `estado-listo-${trackedOrderId}`,
          className: '!rounded-2xl !shadow-xl',
        });
      } else {
        toast.info(mensaje || 'Tu pedido está en preparación', {
          toastId: `estado-prep-${trackedOrderId}`,
          className: '!rounded-2xl !shadow-lg',
        });
      }
    };

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('pedido_actualizado', onPedidoActualizado);

    if (socket.connected) {
      onConnect();
    } else {
      socket.connect();
    }

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('pedido_actualizado', onPedidoActualizado);
    };
  }, [trackedOrderId]);

  const trackNewOrder = useCallback((id) => {
    const n = Number(id);
    if (!Number.isInteger(n) || n < 1) {
      return;
    }
    lastToastEstado.current = null;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ id: n }));
    setTracking({ trackedOrderId: n, estado: 'pendiente' });
  }, []);

  const clearTracking = useCallback(() => {
    lastToastEstado.current = null;
    localStorage.removeItem(STORAGE_KEY);
    setTracking({ trackedOrderId: null, estado: null });
  }, []);

  const value = useMemo(
    () => ({
      trackedOrderId,
      estado,
      socketConnected,
      trackNewOrder,
      clearTracking,
    }),
    [trackedOrderId, estado, socketConnected, trackNewOrder, clearTracking],
  );

  return <OrderStatusContext.Provider value={value}>{children}</OrderStatusContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useOrderStatus() {
  const ctx = useContext(OrderStatusContext);
  if (!ctx) {
    throw new Error('useOrderStatus debe usarse dentro de OrderStatusProvider');
  }
  return ctx;
}
