import React from 'react';
import { motion } from 'framer-motion';
import { CloudRainIcon } from 'lucide-react';
import { useWeather } from '../contexts/WeatherContext';
import { formatHour } from '../utils/format';
import { StatCard } from './StatCard';

export function PrecipCard() {
  const { location } = useWeather();
  const hours = location.hourly.slice(0, 12);
  const peak = hours.reduce((a, b) => b.precipChance > a.precipChance ? b : a, hours[0]);
  const total = Math.round(hours.reduce((sum, h) => sum + h.precipAmount, 0) * 10) / 10;

  return (
    <StatCard
      icon={CloudRainIcon}
      title="Peluang hujan"
      hint={
      peak.precipChance < 25 ?
      'Tidak ada hujan berarti dalam 12 jam ke depan.' :
      `Puncak ${peak.precipChance}% sekitar pukul ${formatHour(peak.hour)} · perkiraan ${total} mm.`
      }>
      
      <div className="flex h-[110px] items-end gap-1.5">
        {hours.map((h, i) =>
        <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
            <span className="text-[10px] font-medium tabular-nums text-inkFaint">{h.precipChance}</span>
            <motion.div
            className="w-full rounded-t-md bg-accent"
            style={{ opacity: 0.35 + h.precipChance / 100 * 0.65 }}
            initial={{ height: 0 }}
            animate={{ height: `${Math.max(4, h.precipChance)}%` }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1], delay: i * 0.03 }} />
          
          </div>
        )}
      </div>
      <div className="mt-2 flex justify-between text-[11px] text-inkFaint">
        <span>Kini</span>
        <span>+6 jam</span>
        <span>+12 jam</span>
      </div>
    </StatCard>);

}