import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownIcon, ArrowUpIcon, MapPinIcon, ThermometerIcon } from 'lucide-react';
import { useWeather } from '../contexts/WeatherContext';
import { formatTemp, formatTempFull } from '../utils/format';
import { conditionLabel } from '../utils/theme';
import { WeatherIcon } from './WeatherIcon';
import { advice } from '../utils/advice';

export function CurrentPanel() {
  const { location, unit, status } = useWeather();
  const { current } = location;
  const tips = advice(location);

  return (
    <section
      aria-label={`Cuaca saat ini di ${location.name}`}
      className="relative overflow-hidden rounded-card border border-line bg-surface p-6 sm:p-8">
      
      <motion.div
        key={location.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: status === 'loading' ? 0.45 : 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
        className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-sm font-medium text-inkMuted">
            <MapPinIcon className="h-4 w-4 text-accent" strokeWidth={2} />
            {location.name}, {location.country}
          </p>

          <div className="mt-3 flex items-start gap-1">
            <span className="font-display text-[92px] font-light leading-[0.85] tracking-tight text-ink sm:text-[124px]">
              {formatTemp(current.temp, unit)}
            </span>
            <span className="mt-3 font-display text-2xl font-light text-inkMuted">
              {unit === 'c' ? 'C' : 'F'}
            </span>
          </div>

          <h1 className="mt-4 font-display text-2xl font-semibold text-ink sm:text-3xl">
            {conditionLabel[current.condition]}
          </h1>
          <p className="mt-1 max-w-md text-[15px] leading-relaxed text-inkMuted">{current.summary}</p>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-inkMuted">
            <span className="flex items-center gap-1.5">
              <ThermometerIcon className="h-4 w-4" strokeWidth={2} />
              Terasa {formatTempFull(current.feelsLike, unit)}
            </span>
            <span className="flex items-center gap-1.5">
              <ArrowUpIcon className="h-4 w-4" strokeWidth={2} />
              {formatTemp(current.high, unit)}
              <span className="mx-1 h-3 w-px bg-line" />
              <ArrowDownIcon className="h-4 w-4" strokeWidth={2} />
              {formatTemp(current.low, unit)}
            </span>
          </div>
        </div>

        <motion.div
          className="shrink-0 self-center text-accent"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
          
          <WeatherIcon condition={current.condition} className="h-40 w-40 sm:h-52 sm:w-52" strokeWidth={0.9} />
        </motion.div>
      </motion.div>

      <ul className="mt-8 grid gap-2 border-t border-line pt-5 sm:grid-cols-3">
        {tips.map((tip) =>
        <li key={tip.label} className="flex items-start gap-2.5 rounded-2xl bg-surfaceAlt px-3.5 py-3">
            <tip.icon className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={2} />
            <span>
              <span className="block text-[13px] font-semibold text-ink">{tip.label}</span>
              <span className="block text-[13px] leading-snug text-inkMuted">{tip.text}</span>
            </span>
          </li>
        )}
      </ul>
    </section>);

}