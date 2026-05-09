/**
 * Para probar en celular / otra PC en la misma red, define en `.env`:
 *   VITE_API_URL=http://192.168.x.x:3000/api
 *   VITE_SOCKET_URL=http://192.168.x.x:3000
 * Si no hay .env, se usa el host actual del navegador y puerto 3000 del backend.
 */
export function getApiBaseUrl() {
  const fromEnv = import.meta.env.VITE_API_URL;
  if (fromEnv && String(fromEnv).trim() !== '') {
    return String(fromEnv).replace(/\/$/, '');
  }
  return `${window.location.protocol}//${window.location.hostname}:3000/api`;
}

export function getSocketUrl() {
  const fromEnv = import.meta.env.VITE_SOCKET_URL;
  if (fromEnv && String(fromEnv).trim() !== '') {
    return String(fromEnv).replace(/\/$/, '');
  }
  const api = import.meta.env.VITE_API_URL;
  if (api && String(api).trim() !== '') {
    return String(api)
      .replace(/\/api\/?$/i, '')
      .replace(/\/$/, '');
  }
  return `${window.location.protocol}//${window.location.hostname}:3000`;
}
