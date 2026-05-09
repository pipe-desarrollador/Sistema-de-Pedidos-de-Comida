import { io } from 'socket.io-client';
import { getSocketUrl } from '../config';

let socket;

/**
 * Conexión única con reconexión automática (socket.io-client).
 * La URL debe apuntar al mismo host que el backend (IP local en red, no "localhost" en el móvil).
 */
export function getSocketSingleton() {
  if (!socket) {
    socket = io(getSocketUrl(), {
      autoConnect: false,
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: Infinity,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 8000,
    });
  }
  return socket;
}
