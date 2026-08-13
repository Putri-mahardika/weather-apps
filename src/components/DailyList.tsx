import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDownIcon, DropletIcon, SunriseIcon, SunsetIcon, WindIcon } from 'lucide-react';
import { useWeather } from '../contexts/WeatherContext';
import { formatTemp } from '../utils/format';
import { conditionLabel } from '../utils/theme';
import { WeatherIcon } from './WeatherIcon';

export function DailyList() {
  const { location, unit } = useWeather();
  const [openDate, setOpenDate] = useState<string | null>(null);
  const days = location.daily;

  const weekMin = Math.min(...days.map((d) => d.min));
  const weekMax = Math.max(...days.map((d) => d.max));
  const span = Math.max(1, weekMax - weekMin);

  return (
    <section aria-label="Prakiraan 7 hari" className="rounded-card border border-line bg-surface p-5 sm:p-6">
      <div className="flex items-baseline justify-between">
        <h2 className="font-display text-lg font-semibold text-ink">7 hari ke depan</h2>
        <p className="text-[13px] text-inkMuted">Ketuk hari untuk rincian</p>
      </div>

      <ul className="mt-3 divide-y divide-line">
        {days.map((day) => {
          const open = openDate === day.date;
          const left = (day.min - weekMin) / span * 100;
          const width = Math.max(8, (day.max - day.min) / span * 100);
          return (
            <li key={day.date}>
              <button
                type="button"
                onClick={() => setOpenDate(open ? null : day.date)}
                aria-expanded={open}
                className="grid w-full grid-cols-[88px_28px_1fr_44px] items-center gap-3 py-3 text-left transition-colors duration-150 ease-soft hover:bg-surfaceAlt sm:grid-cols-[110px_32px_56px_1fr_44px] sm:gap-4">
                
                <span className="truncate text-sm font-medium capitalize text-ink">{day.label}</span>
                <WeatherIcon condition={day.condition} className="h-5 w-5 text-accent" />
                <span className="hidden items-center gap-1 text-[12px] text-inkMuted sm:flex">
                  <DropletIcon className="h-3 w-3" />
                  {day.precipChance}%
                </span>
                <span className="flex items-center gap-3">
                  <span className="w-8 text-right font-display text-[15px] text-inkMuted">
                    {formatTemp(day.min, unit)}
                  </span>
                  <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-surfaceAlt">
                    <motion.span
                      className="absolute inset-y-0 rounded-full bg-accent"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1, left: `${left}%`, width: `${width}%` }}
                      transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }} />
                    
                  </span>
                  <span className="w-8 font-display text-[15px] font-semibold text-ink">
                    {formatTemp(day.max, unit)}
                  </span>
                </span>
                <ChevronDownIcon
                  className="ml-auto h-4 w-4 text-inkFaint transition-transform duration-200 ease-soft"
                  style={{ transform: open ? 'rotate(180deg)' : 'none' }} />
                
              </button>

              <AnimatePresence initial={false}>
                {open &&
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                  className="overflow-hidden">
                  
                    <div className="mb-3 rounded-2xl bg-surfaceAlt p-4">
                      <p className="text-[13px] leading-relaxed text-inkMuted">
                        <span className="font-medium text-ink">{conditionLabel[day.condition]}.</span>{' '}
                        {day.summary}
                      </p>
                      <dl className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                        <Detail icon={WindIcon} label="Angin" value={`${day.windKph} km/j`} />
                        <Detail icon={DropletIcon} label="Kelembapan" value={`${day.humidity}%`} />
                        <Detail icon={SunriseIcon} label="Terbit" value={day.sunrise} />
                        <Detail icon={SunsetIcon} label="Terbenam" value={day.sunset} />
                      </dl>
                    </div>
                  </motion.div>
                }
              </AnimatePresence>
            </li>);

        })}
      </ul>
    </section>);

}

function Detail({
  icon: Icon,
  label,
  value




}: {icon: React.ComponentType<{className?: string;strokeWidth?: number;}>;label: string;value: string;}) {
  return (
    <div>
      <dt className="flex items-center gap-1.5 text-[12px] text-inkFaint">
        <Icon className="h-3.5 w-3.5" strokeWidth={2} />
        {label}
      </dt>
      <dd className="mt-0.5 font-display text-[15px] font-medium text-ink">{value}</dd>
    </div>);

}