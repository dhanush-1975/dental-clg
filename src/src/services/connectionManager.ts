// Connection status and performance monitoring
interface ConnectionStatus {
  isOnline: boolean;
  isConnected: boolean;
  lastChecked: number;
  latency: number;
}

class ConnectionManager {
  private status: ConnectionStatus = {
    isOnline: navigator.onLine,
    isConnected: true,
    lastChecked: Date.now(),
    latency: 0,
  };

  private listeners: Array<(status: ConnectionStatus) => void> = [];

  constructor() {
    // Monitor online/offline status
    window.addEventListener('online', () => this.updateStatus({ isOnline: true }));
    window.addEventListener('offline', () => this.updateStatus({ isOnline: false }));

    // Initial connection check
    this.checkConnection();
    
    // Periodic health checks (every 30 seconds)
    setInterval(() => this.checkConnection(), 30000);
  }

  private async checkConnection() {
    const start = performance.now();
    try {
      // Quick connectivity check against Supabase
      const response = await fetch('https://nkivzpybxkejxdvjqkjw.supabase.co/rest/v1/', { 
        method: 'HEAD',
        mode: 'no-cors',
        cache: 'no-store'
      });
      const latency = performance.now() - start;
      
      this.updateStatus({
        isConnected: true,
        latency: Math.round(latency),
        lastChecked: Date.now(),
      });
    } catch {
      const latency = performance.now() - start;
      this.updateStatus({
        isConnected: false,
        latency: Math.round(latency),
        lastChecked: Date.now(),
      });
    }
  }

  private updateStatus(partial: Partial<ConnectionStatus>) {
    this.status = { ...this.status, ...partial };
    this.notifyListeners();
  }

  private notifyListeners() {
    this.listeners.forEach(listener => listener(this.status));
  }

  subscribe(listener: (status: ConnectionStatus) => void) {
    this.listeners.push(listener);
    // Return unsubscribe function
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  getCurrentStatus(): ConnectionStatus {
    return this.status;
  }

  isHealthy(): boolean {
    return this.status.isOnline && this.status.isConnected;
  }

  retryOnFailure<T>(
    fn: () => Promise<T>,
    maxRetries = 3,
    delayMs = 1000
  ): Promise<T> {
    return this._retry(fn, maxRetries, delayMs);
  }

  private async _retry<T>(
    fn: () => Promise<T>,
    retriesLeft: number,
    delayMs: number
  ): Promise<T> {
    try {
      return await fn();
    } catch (error) {
      if (retriesLeft === 0) throw error;

      // Wait with exponential backoff
      await new Promise(resolve => setTimeout(resolve, delayMs));
      
      return this._retry(fn, retriesLeft - 1, delayMs * 2);
    }
  }
}

export const connectionManager = new ConnectionManager();
