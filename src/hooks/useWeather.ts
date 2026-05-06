import { useState, useEffect } from 'react';

interface WeatherData {
  pressure: number | null;
  loading: boolean;
  error: string | null;
}

export function useWeather() {
  const [data, setData] = useState<WeatherData>({
    pressure: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    if (!navigator.geolocation) {
      setData({ pressure: null, loading: false, error: 'Geolocation is not supported by your browser' });
      return;
    }

    const fetchWeather = async (lat: number, lon: number) => {
      try {
        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=surface_pressure`
        );
        if (!response.ok) throw new Error('Failed to fetch weather data');
        const json = await response.json();
        
        setData({
          pressure: json.current.surface_pressure,
          loading: false,
          error: null,
        });
      } catch (err) {
        setData({
          pressure: null,
          loading: false,
          error: err instanceof Error ? err.message : 'Unknown error occurred',
        });
      }
    };

    const handleSuccess = (position: GeolocationPosition) => {
      fetchWeather(position.coords.latitude, position.coords.longitude);
    };

    const handleError = (error: GeolocationPositionError) => {
      setData({
        pressure: null,
        loading: false,
        error: `Location access denied: ${error.message}`,
      });
    };

    navigator.geolocation.getCurrentPosition(handleSuccess, handleError, {
      enableHighAccuracy: false,
      timeout: 10000,
      maximumAge: 300000, // 5 minutes
    });

  }, []);

  return data;
}
