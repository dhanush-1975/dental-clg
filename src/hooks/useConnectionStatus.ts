import { useEffect, useState } from 'react';
import { connectionManager } from '@/services/connectionManager';

interface ConnectionStatus {
  isOnline: boolean;
  isConnected: boolean;
  lastChecked: number;
  latency: number;
}

export const useConnectionStatus = () => {
  const [status, setStatus] = useState<ConnectionStatus>(
    connectionManager.getCurrentStatus()
  );

  useEffect(() => {
    // Subscribe to connection status updates
    const unsubscribe = connectionManager.subscribe(setStatus);
    
    return unsubscribe;
  }, []);

  return status;
};

export const useIsOnline = () => {
  const status = useConnectionStatus();
  return status.isOnline && status.isConnected;
};
