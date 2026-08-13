import React, { useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeftIcon, ChevronRightIcon, DropletIcon } from 'lucide-react';
import { useWeather } from '../contexts/WeatherContext';
import { formatHour, formatTemp } from '../utils/format';
import { WeatherIcon } from './WeatherIcon';

const CARD_W = 84;

export function HourlyStrip() {
  const { location, unit } = useWeather();
  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const hours = location.hourly;

  const { points, min, max } = useMemo(() => {
    const temps = hours.map((h) => h.temp);
    const min = Math.min(...temps);
    const max = Math.max(...temps);
    const span = Math.max(1, max - min);
    const points = hours.map((h, i) => ({
      x: i * CARD_W + CARD_W / 2,
      y: 52 - (h.temp - min) / span * 40
    }));
    return { points, min, max };
  }, [hours]);

  const path = points.
  map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).
  join(' ');

  const nudge = (dir: 1 | -1) => {
    scroller.current?.scrollBy({ left: dir * CARD_W * 4, behavior: 'smooth' });
  };

  return (
    <section
      aria-label="Prakiraan per jam"
      className="rounded-card border border-line bg-surface p-5 sm:p-6">
      
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-semibold text-ink">24 jam ke depan</h2>
          <p className="text-[13px] text-inkMuted">
            Rentang {formatTemp(min, unit)} – {formatTemp(max, unit)} · geser untuk menelusuri
          </p>
        </div>
        <div className="hidden gap-1.5 sm:flex">
          <button
            type="button"
            onClick={() => nudge(-1)}
            aria-label="Geser ke jam sebelumnya"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-inkMuted transition-colors duration-150 ease-soft hover:bg-surfaceAlt hover:text-ink">
            
            <ChevronLeftIcon className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => nudge(1)}
            aria-label="Geser ke jam berikutnya"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-inkMuted transition-colors duration-150 ease-soft hover:bg-surfaceAlt hover:text-ink">
            
            <ChevronRightIcon className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div ref={scroller} className="no-scrollbar mt-4 overflow-x-auto pb-2">
        <div className="relative" style={{ width: hours.length * CARD_W }}>
          <svg
            className="pointer-events-none absolute left-0 top-[46px]"
            width={hours.length * CARD_W}
            height={64}
            aria-hidden>
            
            <motion.path
              d={path}
              fill="none"
              stroke="var(--accent)"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }} />
            
            {points.map((p, i) =>
            <circle
              key={i}
              cx={p.x}
              cy={p.y}
              r={i === active ? 4.5 : 2.5}
              fill={i === active ? 'var(--accent)' : 'var(--surface)'}
              stroke="var(--accent)"
              strokeWidth={2} />

            )}
          </svg>

          <div className="flex">
            {hours.map((h, i) =>
            <button
              key={i}
              type="button"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              aria-label={`Pukul ${formatHour(h.hour)}, ${formatTemp(h.temp, unit)}, peluang hujan ${h.precipChance} persen`}
              className="flex shrink-0 flex-col items-center rounded-2xl py-2 transition-colors duration-150 ease-soft"
              style={{ width: CARD_W, background: i === active ? 'var(--surface-alt)' : 'transparent' }}>
              
                <span className="text-[12px] font-medium text-inkMuted">
                  {i === 0 ? 'Kini' : formatHour(h.hour)}
                </span>
                <WeatherIcon condition={h.condition} className="mt-1.5 h-5 w-5 text-ink" />
                <span className="mt-[74px] font-display text-[17px] font-medium text-ink">
                  {formatTemp(h.temp, unit)}
                </span>
                <span className="mt-1 flex items-center gap-0.5 text-[11px] text-inkFaint">
                  <DropletIcon className="h-3 w-3" />
                  {h.precipChance}%
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>);

}