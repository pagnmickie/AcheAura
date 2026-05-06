import { useState, useEffect } from 'react';

export interface PainLog {
  id: string;
  timestamp: number;
  dateStr: string;
  painLevel: number;
  pressure: number | null;
}

const STORAGE_KEY = 'ache_aura_logs';

export function useLogs() {
  const [logs, setLogs] = useState<PainLog[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setLogs(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse logs from local storage', e);
      }
    }
  }, []);

  const addLog = (painLevel: number, pressure: number | null) => {
    const now = new Date();
    const newLog: PainLog = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
      timestamp: now.getTime(),
      dateStr: now.toLocaleDateString() + ' ' + now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      painLevel,
      pressure,
    };

    const newLogs = [newLog, ...logs];
    setLogs(newLogs);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newLogs));
  };

  const clearLogs = () => {
    setLogs([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  return { logs, addLog, clearLogs };
}
