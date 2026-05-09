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
