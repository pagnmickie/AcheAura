
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import type { PainLog } from '../hooks/useLogs';
import { History, Trash2 } from 'lucide-react';

interface HistoryChartProps {
  logs: PainLog[];
  onClear: () => void;
}

export function HistoryChart({ logs, onClear }: HistoryChartProps) {
  if (logs.length === 0) {
    return (
      <div className="glass-card animate-fade-in empty-state" style={{ animationDelay: '0.3s' }}>
        <History size={48} color="var(--text-muted)" />
        <p>No pain logs yet. Start tracking to see patterns.</p>
      </div>
    );
  }

  // Reverse to show chronological order from left to right if logs are latest-first
  const chartData = [...logs].reverse().map(log => ({
    time: log.dateStr.split(' ')[1], // Just show time for brevity on mobile
    pain: log.painLevel,
    pressure: log.pressure || 0,
    fullDate: log.dateStr
  }));

  // Find min/max pressure for better scaling
  const pressures = chartData.map(d => d.pressure).filter(p => p > 0);
  const minPressure = pressures.length ? Math.min(...pressures) - 2 : 980;
  const maxPressure = pressures.length ? Math.max(...pressures) + 2 : 1030;

  return (
    <div className="glass-card animate-fade-in" style={{ animationDelay: '0.3s' }}>
      <div className="history-header">
        <h2>Trends</h2>
        <button 
          onClick={onClear} 
          style={{ 
            background: 'transparent', 
            color: 'var(--text-muted)', 
            border: '1px solid var(--text-muted)',
            padding: '0.4rem 0.8rem',
            fontSize: '0.9rem'
          }}
        >
          <Trash2 size={16} /> Clear
        </button>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorPain" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--pain-7)" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="var(--pain-7)" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorPressure" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--accent-cyan)" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="var(--accent-cyan)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--card-border)" vertical={false} />
            <XAxis dataKey="time" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis yAxisId="left" domain={[0, 10]} stroke="var(--pain-7)" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis yAxisId="right" orientation="right" domain={[minPressure, maxPressure]} stroke="var(--accent-cyan)" fontSize={12} tickLine={false} axisLine={false} />
            
            <Tooltip 
              contentStyle={{ backgroundColor: 'var(--bg-darker)', border: '1px solid var(--card-border)', borderRadius: '8px' }}
              labelStyle={{ color: 'var(--text-main)', marginBottom: '4px' }}
              labelFormatter={(label, payload) => payload?.[0]?.payload?.fullDate || label}
            />
            
            <Area yAxisId="left" type="monotone" dataKey="pain" name="Pain Level" stroke="var(--pain-7)" fillOpacity={1} fill="url(#colorPain)" strokeWidth={3} />
            <Area yAxisId="right" type="monotone" dataKey="pressure" name="Pressure (hPa)" stroke="var(--accent-cyan)" fillOpacity={1} fill="url(#colorPressure)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '1rem' }}>
        <span style={{ color: 'var(--pain-7)' }}>● Pain (1-10)</span> &nbsp;&nbsp;
        <span style={{ color: 'var(--accent-cyan)' }}>● Pressure (hPa)</span>
      </p>
    </div>
  );
}
