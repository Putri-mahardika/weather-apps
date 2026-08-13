import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import type { ConditionId } from '../types/weather';

/** Deterministic spread so the ambience never re-shuffles between renders. */
const spread = (count: number, seed: number) =>
Array.from({ length: count }, (_, i) => {
  const n = Math.sin((i + 1) * seed) * 10000;
  return n - Math.floor(n);
});

function Rain({ heavy }: {heavy?: boolean;}) {
  const drops = useMemo(() => spread(heavy ? 60 : 38, 12.9898), [heavy]);
  return (
    <div className="absolute inset-0 overflow-hidden">
      {drops.map((r, i) =>
      <motion.span
        key={i}
        className="absolute w-[1.5px] rounded-full bg-accent"
        style={{
          left: `${r * 100}%`,
          height: heavy ? 46 + r * 40 : 28 + r * 26,
          opacity: 0.18 + r * 0.22
        }}
        initial={{ y: '-20vh' }}
        animate={{ y: '120vh' }}
        transition={{
          duration: heavy ? 0.7 + r * 0.5 : 1.1 + r * 0.8,
          repeat: Infinity,
          ease: 'linear',
          delay: r * 2
        }} />

      )}
    </div>);

}

function Snow() {
  const flakes = useMemo(() => spread(46, 7.233), []);
  return (
    <div className="absolute inset-0 overflow-hidden">
      {flakes.map((r, i) =>
      <motion.span
        key={i}
        className="absolute rounded-full bg-ink"
        style={{
          left: `${r * 100}%`,
          width: 3 + r * 5,
          height: 3 + r * 5,
          opacity: 0.14 + r * 0.2
        }}
        initial={{ y: '-10vh', x: 0 }}
        animate={{ y: '110vh', x: [0, 22, -18, 0] }}
        transition={{
          y: { duration: 9 + r * 8, repeat: Infinity, ease: 'linear', delay: r * 6 },
          x: { duration: 6 + r * 4, repeat: Infinity, ease: 'easeInOut', delay: r * 3 }
        }} />

      )}
    </div>);

}

function Clouds({ density }: {density: number;}) {
  const puffs = useMemo(() => spread(density, 3.717), [density]);
  return (
    <div className="absolute inset-0 overflow-hidden">
      {puffs.map((r, i) =>
      <motion.div
        key={i}
        className="absolute rounded-full bg-surface"
        style={{
          top: `${6 + r * 70}%`,
          width: 220 + r * 320,
          height: 90 + r * 90,
          opacity: 0.16 + r * 0.16
        }}
        initial={{ x: '-40vw' }}
        animate={{ x: '110vw' }}
        transition={{
          duration: 60 + r * 70,
          repeat: Infinity,
          ease: 'linear',
          delay: -r * 60
        }} />

      )}
    </div>);

}

function Sun() {
  return (
    <div className="absolute -right-24 -top-24 h-[420px] w-[420px]">
      <motion.div
        className="absolute inset-0 rounded-full border border-accent"
        style={{ opacity: 0.35 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}>
        
        {Array.from({ length: 12 }).map((_, i) =>
        <span
          key={i}
          className="absolute left-1/2 top-1/2 h-[190px] w-[2px] origin-top bg-accent"
          style={{ transform: `rotate(${i * 30}deg)`, opacity: 0.25 }} />

        )}
      </motion.div>
      <motion.div
        className="absolute inset-16 rounded-full bg-accent"
        style={{ opacity: 0.14 }}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} />
      
    </div>);

}

function Stars() {
  const stars = useMemo(() => spread(70, 21.11), []);
  return (
    <div className="absolute inset-0 overflow-hidden">
      {stars.map((r, i) =>
      <motion.span
        key={i}
        className="absolute rounded-full bg-ink"
        style={{
          left: `${r * 100}%`,
          top: `${i * 37 % 100}%`,
          width: 2 + r * 2,
          height: 2 + r * 2
        }}
        animate={{ opacity: [0.15, 0.7, 0.15] }}
        transition={{ duration: 2.5 + r * 4, repeat: Infinity, ease: 'easeInOut', delay: r * 3 }} />

      )}
      <div className="absolute right-16 top-16 h-40 w-40 rounded-full bg-accent opacity-[0.12]" />
    </div>);

}

function Lightning() {
  return (
    <motion.div
      className="absolute inset-0 bg-accent"
      animate={{ opacity: [0, 0, 0.16, 0, 0.09, 0] }}
      transition={{ duration: 7, repeat: Infinity, times: [0, 0.82, 0.85, 0.88, 0.9, 0.94] }} />);


}

function Gusts() {
  const lines = useMemo(() => spread(14, 5.451), []);
  return (
    <div className="absolute inset-0 overflow-hidden">
      {lines.map((r, i) =>
      <motion.span
        key={i}
        className="absolute h-[2px] rounded-full bg-accent"
        style={{ top: `${r * 100}%`, width: 90 + r * 220, opacity: 0.14 + r * 0.16 }}
        initial={{ x: '-30vw' }}
        animate={{ x: '110vw' }}
        transition={{ duration: 3 + r * 3, repeat: Infinity, ease: 'linear', delay: r * 4 }} />

      )}
    </div>);

}

function Fog() {
  const bands = useMemo(() => spread(6, 9.13), []);
  return (
    <div className="absolute inset-0 overflow-hidden">
      {bands.map((r, i) =>
      <motion.div
        key={i}
        className="absolute left-0 w-[160%] bg-surface"
        style={{ top: `${8 + i * 15}%`, height: 60 + r * 70, opacity: 0.22 + r * 0.16 }}
        animate={{ x: ['-10%', '0%', '-10%'] }}
        transition={{ duration: 24 + r * 20, repeat: Infinity, ease: 'easeInOut' }} />

      )}
    </div>);

}

export function WeatherBackground({ condition }: {condition: ConditionId;}) {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {condition === 'clear-day' && <Sun />}
      {condition === 'clear-night' && <Stars />}
      {condition === 'partly-cloudy' &&
      <>
          <Sun />
          <Clouds density={5} />
        </>
      }
      {condition === 'cloudy' && <Clouds density={8} />}
      {condition === 'fog' && <Fog />}
      {condition === 'windy' && <Gusts />}
      {condition === 'rain' &&
      <>
          <Clouds density={4} />
          <Rain />
        </>
      }
      {condition === 'thunderstorm' &&
      <>
          <Clouds density={5} />
          <Rain heavy />
          <Lightning />
        </>
      }
      {condition === 'snow' &&
      <>
          <Clouds density={4} />
          <Snow />
        </>
      }
    </div>);

}