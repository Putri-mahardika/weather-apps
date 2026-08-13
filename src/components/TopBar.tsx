import React, { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  MapPinIcon,
  RefreshCwIcon,
  SearchIcon,
  StarIcon,
  XIcon } from
'lucide-react';
import { cities } from '../data/locations';
import { allLocations, useWeather } from '../contexts/WeatherContext';
import { formatTemp } from '../utils/format';
import { WeatherIcon } from './WeatherIcon';

export function TopBar() {
  const { location, unit, setUnit, selectLocation, savedIds, toggleSaved, status, refresh, lastUpdatedLabel } =
  useWeather();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return cities;
    return cities.filter((c) =>
    [c.name, c.region, c.country].some((v) => v.toLowerCase().includes(q))
    );
  }, [query]);

  const isSaved = savedIds.includes(location.id);

  return (
    <header className="relative z-20 flex flex-col gap-4 pb-2 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent">
          <WeatherIcon condition={location.current.condition} className="h-6 w-6 text-accentInk" strokeWidth={2} />
        </div>
        <div>
          <p className="font-display text-lg font-semibold leading-tight text-ink">Langit</p>
          <p className="text-xs text-inkMuted">Diperbarui {lastUpdatedLabel} · waktu lokal {location.timeLabel}</p>
        </div>
      </div>

      <div className="flex flex-1 flex-wrap items-center gap-2 lg:max-w-2xl lg:flex-nowrap lg:justify-end">
        <div className="relative min-w-[220px] flex-1">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-inkFaint" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onBlur={() => window.setTimeout(() => setOpen(false), 120)}
            placeholder="Cari kota atau wilayah…"
            aria-label="Cari lokasi"
            className="h-11 w-full rounded-full border border-line bg-surface pl-9 pr-9 text-sm text-ink outline-none transition-colors duration-150 ease-soft placeholder:text-inkFaint focus:border-accent" />
          
          {query &&
          <button
            type="button"
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            aria-label="Hapus pencarian"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-inkFaint transition-colors duration-150 ease-soft hover:text-ink">
            
              <XIcon className="h-4 w-4" />
            </button>
          }

          <AnimatePresence>
            {open &&
            <motion.ul
              initial={{ opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              className="absolute left-0 right-0 top-[52px] max-h-80 overflow-y-auto rounded-card border border-line bg-surface p-1.5 shadow-xl"
              role="listbox"
              aria-label="Hasil pencarian lokasi">
              
                {results.length === 0 &&
              <li className="px-3 py-6 text-center text-sm text-inkMuted">
                    Tidak ada kota yang cocok dengan “{query}”.
                  </li>
              }
                {results.map((city) => {
                const w = allLocations[city.id];
                return (
                  <li key={city.id}>
                      <button
                      type="button"
                      role="option"
                      aria-selected={city.id === location.id}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        selectLocation(city.id);
                        setQuery('');
                        setOpen(false);
                      }}
                      className="flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors duration-150 ease-soft hover:bg-surfaceAlt">
                      
                        <WeatherIcon condition={w.current.condition} className="h-5 w-5 shrink-0 text-accent" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium text-ink">{city.name}</span>
                          <span className="block truncate text-xs text-inkMuted">
                            {city.region}, {city.country}
                          </span>
                        </span>
                        <span className="font-display text-base text-ink">
                          {formatTemp(w.current.temp, unit)}
                        </span>
                      </button>
                    </li>);

              })}
              </motion.ul>
            }
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={() => toggleSaved(location.id)}
          aria-pressed={isSaved}
          className="flex h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-medium text-ink transition-colors duration-150 ease-soft hover:bg-surfaceAlt">
          
          <StarIcon
            className="h-4 w-4"
            strokeWidth={2}
            style={{ color: isSaved ? 'var(--accent)' : 'inherit', fill: isSaved ? 'var(--accent)' : 'transparent' }} />
          
          <span className="hidden sm:inline">{isSaved ? 'Tersimpan' : 'Simpan'}</span>
        </button>

        <button
          type="button"
          onClick={refresh}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors duration-150 ease-soft hover:bg-surfaceAlt"
          aria-label="Muat ulang data cuaca">
          
          <RefreshCwIcon
            className={`h-4 w-4 ${status === 'loading' ? 'animate-spin' : ''}`}
            strokeWidth={2} />
          
        </button>

        <div className="flex h-11 items-center rounded-full border border-line bg-surface p-1" role="group" aria-label="Satuan suhu">
          {(['c', 'f'] as const).map((u) =>
          <button
            key={u}
            type="button"
            onClick={() => setUnit(u)}
            aria-pressed={unit === u}
            className="relative h-9 w-11 rounded-full text-sm font-semibold">
            
              {unit === u &&
            <motion.span
              layoutId="unit-pill"
              className="absolute inset-0 rounded-full bg-accent"
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }} />

            }
              <span className={`relative ${unit === u ? 'text-accentInk' : 'text-inkMuted'}`}>
                °{u.toUpperCase()}
              </span>
            </button>
          )}
        </div>
      </div>
    </header>);

}

export function SavedLocations() {
  const { saved, location, selectLocation, unit } = useWeather();
  if (saved.length === 0) {
    return (
      <div className="rounded-card border border-dashed border-line bg-surface p-5 text-center">
        <MapPinIcon className="mx-auto h-5 w-5 text-inkFaint" />
        <p className="mt-2 text-sm font-medium text-ink">Belum ada lokasi tersimpan</p>
        <p className="mt-1 text-xs text-inkMuted">
          Cari kota lalu tekan “Simpan” untuk melihatnya berjajar di sini.
        </p>
      </div>);

  }
  return (
    <section aria-label="Lokasi tersimpan" className="rounded-card border border-line bg-surface p-2">
      <h3 className="px-3 pb-1 pt-2 text-[13px] font-semibold uppercase tracking-wide text-inkMuted">
        Lokasi tersimpan
      </h3>
      <ul>
        {saved.map((city) => {
          const active = city.id === location.id;
          return (
            <li key={city.id}>
              <button
                type="button"
                onClick={() => selectLocation(city.id)}
                aria-current={active}
                className="flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors duration-150 ease-soft hover:bg-surfaceAlt"
                style={{ background: active ? 'var(--surface-alt)' : 'transparent' }}>
                
                <WeatherIcon condition={city.current.condition} className="h-5 w-5 shrink-0 text-accent" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-ink">{city.name}</span>
                  <span className="block truncate text-xs text-inkMuted">
                    {city.timeLabel} · {city.country}
                  </span>
                </span>
                <span className="font-display text-lg text-ink">{formatTemp(city.current.temp, unit)}</span>
              </button>
            </li>);

        })}
      </ul>
    </section>);

}