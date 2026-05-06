
import { Activity } from 'lucide-react';
import './App.css';
import { useWeather } from './hooks/useWeather';
import { useLogs } from './hooks/useLogs';
import { WeatherCard } from './components/WeatherCard';
import { PainInput } from './components/PainInput';
import { HistoryChart } from './components/HistoryChart';

function App() {
  const { pressure, loading, error } = useWeather();
  const { logs, addLog, clearLogs } = useLogs();

  const handleLogPain = (level: number) => {
    addLog(level, pressure);
  };

  return (
    <>
      <header className="animate-fade-in">
        <h1>
          <Activity color="var(--accent-cyan)" size={36} />
          <span className="gradient-text">Ache & Aura</span>
        </h1>
        <p>Track your pain, feel the pressure</p>
      </header>

      <main>
        <WeatherCard 
          pressure={pressure} 
          loading={loading} 
          error={error} 
        />
        
        <PainInput 
          onLog={handleLogPain} 
          disabled={loading || (error !== null && error.includes("denied"))} 
        />
        
        <HistoryChart 
          logs={logs} 
          onClear={clearLogs} 
        />
      </main>
    </>
  );
}

export default App;
