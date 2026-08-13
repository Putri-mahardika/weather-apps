import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangleIcon, ChevronDownIcon, XIcon } from 'lucide-react';
import type { WeatherAlert } from '../types/weather';

const severityLabel: Record<WeatherAlert['severity'], string> = {
  advisory: 'Imbauan',
  watch: 'Siaga',
  warning: 'Peringatan'
};

export function AlertBanner({ alerts }: {alerts: WeatherAlert[];}) {
  const [dismissed, setDismissed] = useState<string[]>([]);
  const visible = alerts.filter((a) => !dismissed.includes(a.id));
  if (visible.length === 0) return null;

  return (
    <div className="space-y-2">
      <AnimatePresence initial={false}>
        {visible.map((alert) =>
        <AlertRow
          key={alert.id}
          alert={alert}
          onDismiss={() => setDismissed((d) => [...d, alert.id])} />

        )}
      </AnimatePresence>
    </div>);

}

function AlertRow({ alert, onDismiss }: {alert: WeatherAlert;onDismiss: () => void;}) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
      className="overflow-hidden rounded-card border bg-surface"
      style={{ borderColor: 'color-mix(in srgb, var(--warn) 45%, transparent)' }}
      role="alert">
      
      <div className="flex items-start gap-3 p-4">
        <span
          className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
          style={{ background: 'color-mix(in srgb, var(--warn) 16%, transparent)' }}>
          
          <AlertTriangleIcon className="h-4 w-4" style={{ color: 'var(--warn)' }} strokeWidth={2} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-baseline gap-x-2 font-display text-[15px] font-semibold text-ink">
            {alert.title}
            <span className="text-xs font-medium uppercase tracking-wide" style={{ color: 'var(--warn)' }}>
              {severityLabel[alert.severity]}
            </span>
          </p>
          <p className="mt-0.5 text-[13px] text-inkMuted">{alert.until}</p>
          <AnimatePresence initial={false}>
            {open &&
            <motion.p
              key="detail"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="overflow-hidden text-[13px] leading-relaxed text-inkMuted">
              
                <span className="mt-2 block">{alert.detail}</span>
              </motion.p>
            }
          </AnimatePresence>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="flex h-8 items-center gap-1 rounded-full px-3 text-xs font-medium text-inkMuted transition-colors duration-150 ease-soft hover:bg-surfaceAlt hover:text-ink">
            
            {open ? 'Tutup' : 'Detail'}
            <ChevronDownIcon
              className="h-3.5 w-3.5 transition-transform duration-200 ease-soft"
              style={{ transform: open ? 'rotate(180deg)' : 'none' }} />
            
          </button>
          <button
            type="button"
            onClick={onDismiss}
            aria-label={`Tutup peringatan ${alert.title}`}
            className="flex h-8 w-8 items-center justify-center rounded-full text-inkFaint transition-colors duration-150 ease-soft hover:bg-surfaceAlt hover:text-ink">
            
            <XIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.div>);

}