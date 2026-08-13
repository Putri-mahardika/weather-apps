import React from 'react';
import { motion } from 'framer-motion';
import {
  CloudIcon,
  DropletsIcon,
  EyeIcon,
  GaugeIcon,
  SunIcon,
  ThermometerSnowflakeIcon } from
'lucide-react';
import { useWeather } from '../contexts/WeatherContext';
import { formatTempFull, uvLabel, visibilityLabel } from '../utils/format';

export function MetricsGrid() {
  const { location, unit } = useWeather();
  const c = location.current;

  const metrics = [
  {
    icon: SunIcon,
    label: 'Indeks UV',
    value: String(c.uv),
    caption: uvLabel(c.uv),
    ratio: c.uv / 12
  },
  {
    icon: DropletsIcon,
    label: 'Kelembapan',
    value: `${c.humidity}%`,
    caption: c.humidity > 80 ? 'Terasa pengap' : 'Nyaman',
    ratio: c.humidity / 100
  },
  {
    icon: GaugeIcon,
    label: 'Tekanan',
    value: `${c.pressureHpa}`,
    caption: c.pressureHpa < 1010 ? 'Turun · cuaca labil' : 'Stabil · hPa',
    ratio: (c.pressureHpa - 970) / 70
  },
  {
    icon: EyeIcon,
    label: 'Jarak pandang',
    value: `${c.visibilityKm} km`,
    caption: visibilityLabel(c.visibilityKm),
    ratio: Math.min(1, c.visibilityKm / 20)
  },
  {
    icon: ThermometerSnowflakeIcon,
    label: 'Titik embun',
    value: formatTempFull(c.dewPoint, unit),
    caption: c.dewPoint > 21 ? 'Gerah' : 'Kering & sejuk',
    ratio: Math.min(1, Math.max(0, (c.dewPoint + 10) / 40))
  },
  {
    icon: CloudIcon,
    label: 'Tutupan awan',
    value: `${c.cloudCover}%`,
    caption: c.cloudCover > 70 ? 'Langit tertutup' : 'Langit terbuka',
    ratio: c.cloudCover / 100
  }];


  return (
    <section aria-label="Detail pengukuran" className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {metrics.map((m) =>
      <div key={m.label} className="flex flex-col rounded-card border border-line bg-surface p-4">
          <div className="flex items-center gap-1.5 text-inkFaint">
            <m.icon className="h-3.5 w-3.5" strokeWidth={2} />
            <span className="text-[12px] font-medium">{m.label}</span>
          </div>
          <p className="mt-2 font-display text-2xl font-medium leading-none text-ink">{m.value}</p>
          <p className="mt-1 text-[12px] text-inkMuted">{m.caption}</p>
          <div className="mt-auto pt-3">
            <div className="h-1 overflow-hidden rounded-full bg-surfaceAlt">
              <motion.div
              className="h-full rounded-full bg-accent"
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(100, Math.max(3, m.ratio * 100))}%` }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }} />
            
            </div>
          </div>
        </div>
      )}
    </section>);

}