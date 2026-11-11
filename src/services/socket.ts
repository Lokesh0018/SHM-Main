import { io, Socket } from 'socket.io-client';

let socket: Socket | null = null;

/**
 * Resolves the Socket.IO server URL from environment variables.
 * Defaults to http://localhost:5000
 */
export const getSocketUrl = (): string => {
  const envUrl = import.meta.env.VITE_SOCKET_URL || import.meta.env.VITE_API_BASE_URL;
  if (envUrl && typeof envUrl === 'string' && envUrl.trim() !== '') {
    return envUrl.trim().replace(/\/api\/?$/, '').replace(/\/+$/, '');
  }
  return 'http://localhost:5000';
};

/**
 * Singleton Socket.IO Client instance.
 * Reconnects automatically and maintains single persistent connection.
 */
export const getSocket = (): Socket => {
  if (!socket) {
    const socketUrl = getSocketUrl();
    socket = io(socketUrl, {
      withCredentials: true,
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: 3,
      reconnectionDelay: 5000,
      autoConnect: false,
    });

    if (import.meta.env.DEV) {
      socket.on('connect', () => {
        console.log('[Socket] Connected');
      });

      socket.on('connect_error', (err) => {
        // Suppress warning spam if local dev server is not running
        if (import.meta.env.DEV && false) {
          console.warn('[Socket] Connection warning:', err.message);
        }
      });

      socket.on('disconnect', () => {
        console.log('[Socket] Disconnected');
      });
    }
  }

  return socket;
};

export interface InternshipSocketCallbacks {
  onCreated?: (internship: any) => void;
  onUpdated?: (internship: any) => void;
  onDeleted?: (data: { id?: number | string; internshipId?: number | string; [key: string]: any }) => void;
}

/**
 * Subscribes to real-time internship change events.
 * Returns an unsubscribe cleanup function to prevent memory leaks and duplicate cards.
 */
export const subscribeToInternshipEvents = (callbacks: InternshipSocketCallbacks): (() => void) => {
  const s = getSocket();
  if (!s.connected) {
    s.connect();
  }

  const handleCreated = (payload: any) => {
    if (import.meta.env.DEV) {
      console.log('[Socket] internship:created');
    }
    const item = payload?.internship || payload?.data || payload;
    if (item && callbacks.onCreated) {
      callbacks.onCreated(item);
    }
  };

  const handleUpdated = (payload: any) => {
    if (import.meta.env.DEV) {
      console.log('[Socket] internship:updated');
    }
    const item = payload?.internship || payload?.data || payload;
    if (item && callbacks.onUpdated) {
      callbacks.onUpdated(item);
    }
  };

  const handleDeleted = (payload: any) => {
    if (import.meta.env.DEV) {
      console.log('[Socket] internship:deleted');
    }
    if (callbacks.onDeleted) {
      callbacks.onDeleted(payload);
    }
  };

  s.on('internship:created', handleCreated);
  s.on('internship:updated', handleUpdated);
  s.on('internship:deleted', handleDeleted);

  // Return cleanup function
  return () => {
    s.off('internship:created', handleCreated);
    s.off('internship:updated', handleUpdated);
    s.off('internship:deleted', handleDeleted);
  };
};

