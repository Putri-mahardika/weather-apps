import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { cities } from '../data/locations';
import type { CityProfile } from '../data/locations';
import { buildLocationWeather, fetchLiveLocationWeather } from '../utils/forecast';
import type { LocationWeather, Unit } from '../types/weather';

type Status = 'idle' | 'loading' | 'error';

interface WeatherContextValue {
  location: LocationWeather;
  profile: CityProfile;
  unit: Unit;
  status: Status;
  savedIds: string[];
  saved: LocationWeather[];
  setUnit: (unit: Unit) => void;
  selectLocation: (id: string) => void;
  toggleSaved: (id: string) => void;
  refresh: () => void;
  lastUpdatedLabel: string;
}

const WeatherContext = createContext<WeatherContextValue | null>(null);

// Menjaga kompatibilitas export allLocations bawaan
const allWeatherInitial: Record<string, LocationWeather> = cities.reduce(
  (acc, city) => ({ ...acc, [city.id]: buildLocationWeather(city) }),
  {}
);

export const allLocations = allWeatherInitial;

export function WeatherProvider({ children }: { children: React.ReactNode }) {
  const [activeId, setActiveId] = useState<string>(cities[0].id);
  const [unit, setUnit] = useState<Unit>('c');
  const [status, setStatus] = useState<Status>('idle');
  const [savedIds, setSavedIds] = useState<string[]>(['jakarta', 'bandung', 'bali', 'tokyo']);
  const [updatedAt, setUpdatedAt] = useState<number>(0);
  
  const [weatherMap, setWeatherMap] = useState<Record<string, LocationWeather>>(allWeatherInitial);

  const loadCityData = useCallback(async (cityId: string) => {
    const profile = cities.find((c) => c.id === cityId) ?? cities[0];
    setStatus('loading');
    try {
      const liveData = await fetchLiveLocationWeather(profile);
      setWeatherMap((prev) => ({ ...prev, [cityId]: liveData }));
      setStatus('idle');
    } catch (err) {
      console.error(`Gagal fetch live data untuk ${cityId}:`, err);
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    loadCityData(activeId);
  }, [activeId, loadCityData]);

  const selectLocation = useCallback((id: string) => {
    setActiveId(id);
  }, []);

  const refresh = useCallback(() => {
    setUpdatedAt((n) => n + 1);
    loadCityData(activeId);
  }, [activeId, loadCityData]);

  const toggleSaved = useCallback((id: string) => {
    setSavedIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));
  }, []);

  const profile = cities.find((c) => c.id === activeId) ?? cities[0];
  const currentLocation = weatherMap[activeId] || buildLocationWeather(profile);

  const value = useMemo<WeatherContextValue>(() => {
    return {
      location: currentLocation,
      profile,
      unit,
      status,
      savedIds,
      saved: savedIds.map((id) => weatherMap[id] || buildLocationWeather(cities.find((c) => c.id === id) ?? cities[0])),
      setUnit,
      selectLocation,
      toggleSaved,
      refresh,
      lastUpdatedLabel: updatedAt === 0 ? 'baru saja' : `${updatedAt} menit lalu`
    };
  }, [currentLocation, profile, unit, status, savedIds, weatherMap, selectLocation, toggleSaved, refresh, updatedAt]);

  return <WeatherContext.Provider value={value}>{children}</WeatherContext.Provider>;
}

export function useWeather(): WeatherContextValue {
  const ctx = useContext(WeatherContext);
  if (!ctx) throw new Error('useWeather must be used inside WeatherProvider');
  return ctx;
}