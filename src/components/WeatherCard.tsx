
import { CloudRainWind, Loader2, MapPinOff } from 'lucide-react';

interface WeatherCardProps {
  pressure: number | null;
  loading: boolean;
  error: string | null;
}

export function WeatherCard({ pressure, loading, error }: WeatherCardProps) {
  return (
    <div className="glass-card animate-fade-in" style={{ animationDelay: '0.1s' }}>
      <div className="weather-info">
        <div>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '0.25rem', color: 'var(--text-muted)' }}>
            Current Pressure
          </h2>
          
          {loading && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-cyan)' }}>
              <Loader2 className="animate-pulse" size={24} style={{ animation: 'spin 2s linear infinite' }} />
              <span>Fetching local data...</span>
            </div>
          )}
          
          {error && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--pain-7)', fontSize: '0.9rem' }}>
              <MapPinOff size={20} />
              <span>{error}</span>
            </div>
          )}

          {!loading && !error && pressure !== null && (
            <div className="weather-value">
              {pressure.toFixed(1)} <span className="weather-unit">hPa</span>
            </div>
          )}
        </div>

        <div className="weather-icon-wrapper">
          <CloudRainWind size={40} />
        </div>
      </div>
      <style>{`
        @keyframes spin { 100% { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
