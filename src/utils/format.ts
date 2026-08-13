import type { Unit } from '../types/weather';

export const toUnit = (celsius: number, unit: Unit): number =>
unit === 'c' ? celsius : celsius * 1.8 + 32;

export const formatTemp = (celsius: number, unit: Unit): string =>
`${Math.round(toUnit(celsius, unit))}°`;

export const formatTempFull = (celsius: number, unit: Unit): string =>
`${Math.round(toUnit(celsius, unit))}°${unit === 'c' ? 'C' : 'F'}`;

export const formatHour = (hour: number): string => `${String(hour).padStart(2, '0')}.00`;

const compass = ['U', 'TL', 'T', 'TG', 'S', 'BD', 'B', 'BL'];

export const windDirection = (deg: number): string =>
compass[Math.round(deg / 45) % 8];

export const windDirectionLong = (deg: number): string => {
  const names = [
  'Utara',
  'Timur Laut',
  'Timur',
  'Tenggara',
  'Selatan',
  'Barat Daya',
  'Barat',
  'Barat Laut'];

  return names[Math.round(deg / 45) % 8];
};

export const uvLabel = (uv: number): string => {
  if (uv <= 2) return 'Rendah';
  if (uv <= 5) return 'Sedang';
  if (uv <= 7) return 'Tinggi';
  if (uv <= 10) return 'Sangat tinggi';
  return 'Ekstrem';
};

export const aqiTone = (aqi: number): string => {
  if (aqi <= 50) return '#3F9A5A';
  if (aqi <= 100) return '#C99A1E';
  if (aqi <= 150) return '#D97324';
  if (aqi <= 200) return '#C7402F';
  return '#8B3A8F';
};

export const visibilityLabel = (km: number): string => {
  if (km < 2) return 'Sangat terbatas';
  if (km < 6) return 'Terbatas';
  if (km < 12) return 'Cukup jelas';
  return 'Sangat jelas';
};