import React from 'react';
import { motion } from 'framer-motion';
import { SunriseIcon } from 'lucide-react';
import { useWeather } from '../contexts/WeatherContext';
import { decimalHourToLabel } from '../utils/forecast';
import { StatCard } from './StatCard';

export function SunPathCard() {
  const { location, profile } = useWeather();
  const { sunriseHour, sunsetHour } = profile;
  const now = location.localHour + location.localMinute / 60;
  const progress = Math.min(1, Math.max(0, (now - sunriseHour) / (sunsetHour - sunriseHour)));
  const isDay = now >= sunriseHour && now <= sunsetHour;

  const W = 260;
  const H = 96;
  const x = 14 + progress * (W - 28);
  const t = progress;
  const y = H - 14 - Math.sin(Math.PI * t) * (H - 34);

  const daylight = sunsetHour - sunriseHour;
  const hours = Math.floor(daylight);
  const minutes = Math.round((daylight - hours) * 60);

  return (
    <StatCard
      icon={SunriseIcon}
      title="Lintasan matahari"
      hint={isDay ? `Sisa ${Math.max(0, Math.round((sunsetHour - now) * 60))} menit sampai matahari terbenam.` : 'Matahari sudah di bawah horizon.'}>
      
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Matahari terbit ${decimalHourToLabel(sunriseHour)}, terbenam ${decimalHourToLabel(sunsetHour)}`}>
        <line x1={0} y1={H - 14} x2={W} y2={H - 14} stroke="var(--line)" strokeWidth={1} />
        <path
          d={`M 14 ${H - 14} Q ${W / 2} ${-(H - 34) * 1.15 + H - 14} ${W - 14} ${H - 14}`}
          fill="none"
          stroke="var(--line)"
          strokeWidth={2}
          strokeDasharray="4 6" />
        
        {isDay &&
        <motion.circle
          cx={x}
          cy={y}
          r={9}
          fill="var(--accent)"
          initial={{ scale: 0.96, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }} />

        }
      </svg>

      <dl className="mt-2 flex items-end justify-between">
        <div>
          <dt className="text-[12px] text-inkFaint">Terbit</dt>
          <dd className="font-display text-lg font-medium text-ink">{decimalHourToLabel(sunriseHour)}</dd>
        </div>
        <div className="text-center">
          <dt className="text-[12px] text-inkFaint">Durasi siang</dt>
          <dd className="font-display text-lg font-medium text-ink">
            {hours}j {minutes}m
          </dd>
        </div>
        <div className="text-right">
          <dt className="text-[12px] text-inkFaint">Terbenam</dt>
          <dd className="font-display text-lg font-medium text-ink">{decimalHourToLabel(sunsetHour)}</dd>
        </div>
      </dl>
    </StatCard>);

}