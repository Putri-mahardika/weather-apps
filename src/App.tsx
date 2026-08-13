import React from 'react';
import { motion } from 'framer-motion';
import { WeatherProvider, useWeather } from './contexts/WeatherContext';
import { conditionThemes } from './utils/theme';
import { WeatherBackground } from './components/WeatherBackground';
import { SavedLocations, TopBar } from './components/TopBar';
import { AlertBanner } from './components/AlertBanner';
import { CurrentPanel } from './components/CurrentPanel';
import { HourlyStrip } from './components/HourlyStrip';
import { DailyList } from './components/DailyList';
import { MetricsGrid } from './components/MetricsGrid';
import { AirQualityCard } from './components/AirQualityCard';
import { SunPathCard } from './components/SunPathCard';
import { WindCard } from './components/WindCard';
import { PrecipCard } from './components/PrecipCard';

function WeatherScreen() {
  const { location, status } = useWeather();
  const theme = conditionThemes[location.current.condition];

  return (
    <div
      className="relative min-h-full w-full bg-canvas font-sans"
      style={{ ...theme, transition: 'background-color 400ms cubic-bezier(0.23, 1, 0.32, 1)' } as React.CSSProperties}>
      
      <WeatherBackground condition={location.current.condition} />

      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-4 py-5 sm:px-6 lg:px-8">
        <TopBar />

        <motion.div
          animate={{ opacity: status === 'loading' ? 0.6 : 1 }}
          transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          className="mt-4 space-y-4">
          
          <AlertBanner alerts={location.alerts} />

          <div className="grid gap-4 lg:grid-cols-12">
            <main className="space-y-4 lg:col-span-8">
              <CurrentPanel />
              <HourlyStrip />
              <MetricsGrid />
              <DailyList />
            </main>

            <aside aria-label="Ringkasan kondisi" className="space-y-4 lg:col-span-4">
              <SavedLocations />
              <PrecipCard />
              <AirQualityCard />
              <SunPathCard />
              <WindCard />
            </aside>
          </div>

          <footer className="pb-6 pt-2 text-center text-[12px] text-inkFaint">
            Langit · data prakiraan simulasi untuk keperluan purwarupa desain
          </footer>
        </motion.div>
      </div>
    </div>);

}

export function App() {
  return (
    <WeatherProvider>
      <WeatherScreen />
    </WeatherProvider>);

}