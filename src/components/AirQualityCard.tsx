import React from 'react';
import { motion } from 'framer-motion';
import { LeafIcon } from 'lucide-react';
import { useWeather } from '../contexts/WeatherContext';
import { aqiTone } from '../utils/format';
import { StatCard } from './StatCard';

const pollutants = [
{ key: 'pm25', label: 'PM2.5', max: 120, unit: 'µg/m³' },
{ key: 'pm10', label: 'PM10', max: 180, unit: 'µg/m³' },
{ key: 'o3', label: 'O₃', max: 90, unit: 'ppb' },
{ key: 'no2', label: 'NO₂', max: 60, unit: 'ppb' }] as
const;

export function AirQualityCard() {
  const { location } = useWeather();
  const { air } = location;
  const tone = aqiTone(air.aqi);
  const ratio = Math.min(1, air.aqi / 300);
  const circumference = Math.PI * 52;

  return (
    <StatCard icon={LeafIcon} title="Kualitas udara" hint={`Indeks AQI dari 0 (bersih) sampai 300+ (berbahaya).`}>
      <div className="flex items-center gap-5">
        <div className="relative h-[74px] w-[130px] shrink-0">
          <svg viewBox="0 0 130 74" className="h-full w-full" aria-hidden>
            <path
              d="M 13 66 A 52 52 0 0 1 117 66"
              fill="none"
              stroke="var(--surface-alt)"
              strokeWidth={10}
              strokeLinecap="round" />
            
            <motion.path
              d="M 13 66 A 52 52 0 0 1 117 66"
              fill="none"
              stroke={tone}
              strokeWidth={10}
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: circumference * (1 - ratio) }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }} />
            
          </svg>
          <div className="absolute inset-x-0 bottom-0 text-center">
            <span className="font-display text-3xl font-semibold text-ink">{air.aqi}</span>
          </div>
        </div>
        <div className="min-w-0">
          <span
            className="inline-block rounded-full px-2.5 py-1 text-[12px] font-semibold"
            style={{ background: `color-mix(in srgb, ${tone} 18%, transparent)`, color: tone }}>
            
            {air.label}
          </span>
          <p className="mt-2 text-[13px] leading-snug text-inkMuted">
            {air.aqi <= 50 ?
            'Udara bersih, aman untuk aktivitas luar ruang.' :
            air.aqi <= 100 ?
            'Masih dapat diterima, kelompok sensitif perlu perhatian.' :
            'Kurangi aktivitas berat di luar dan pertimbangkan masker.'}
          </p>
        </div>
      </div>

      <dl className="mt-5 space-y-2.5">
        {pollutants.map((p) => {
          const value = air[p.key];
          return (
            <div key={p.key} className="flex items-center gap-3">
              <dt className="w-14 shrink-0 text-[12px] font-medium text-inkMuted">{p.label}</dt>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surfaceAlt">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: tone }}
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(100, value / p.max * 100)}%` }}
                  transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }} />
                
              </div>
              <dd className="w-20 shrink-0 text-right text-[12px] tabular-nums text-inkMuted">
                {value} {p.unit}
              </dd>
            </div>);

        })}
      </dl>
    </StatCard>);

}