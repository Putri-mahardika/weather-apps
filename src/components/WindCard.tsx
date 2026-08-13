import React from 'react';
import { motion } from 'framer-motion';
import { WindIcon } from 'lucide-react';
import { useWeather } from '../contexts/WeatherContext';
import { windDirection, windDirectionLong } from '../utils/format';
import { StatCard } from './StatCard';

const marks = ['U', 'T', 'S', 'B'];

export function WindCard() {
  const { location } = useWeather();
  const { windKph, windDeg, gustKph } = location.current;

  return (
    <StatCard icon={WindIcon} title="Angin" hint={`Hembusan puncak ${gustKph} km/j dari arah ${windDirectionLong(windDeg)}.`}>
      <div className="flex items-center gap-5">
        <div className="relative h-[104px] w-[104px] shrink-0">
          <div className="absolute inset-0 rounded-full border border-line" />
          {marks.map((m, i) =>
          <span
            key={m}
            className="absolute text-[11px] font-medium text-inkFaint"
            style={{
              top: i === 0 ? 4 : i === 2 ? 'auto' : '50%',
              bottom: i === 2 ? 4 : 'auto',
              left: i === 3 ? 5 : i === 1 ? 'auto' : '50%',
              right: i === 1 ? 5 : 'auto',
              transform: i % 2 === 0 ? 'translateX(-50%)' : 'translateY(-50%)'
            }}>
            
              {m}
            </span>
          )}
          <motion.div
            className="absolute inset-0 flex items-start justify-center pt-4"
            initial={{ rotate: 0 }}
            animate={{ rotate: windDeg }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}>
            
            <span className="block h-9 w-[3px] rounded-full bg-accent" />
          </motion.div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="h-2.5 w-2.5 rounded-full bg-accent" />
          </div>
        </div>

        <div>
          <p className="font-display text-4xl font-light leading-none text-ink">
            {windKph}
            <span className="ml-1 font-sans text-sm font-medium text-inkMuted">km/j</span>
          </p>
          <p className="mt-1.5 text-[13px] text-inkMuted">
            Arah {windDirection(windDeg)} · {windDeg}°
          </p>
          <p className="mt-2 inline-block rounded-full bg-surfaceAlt px-2.5 py-1 text-[12px] font-medium text-ink">
            {windKph < 12 ? 'Semilir' : windKph < 25 ? 'Sedang' : 'Kencang'}
          </p>
        </div>
      </div>
    </StatCard>);

}