import React from 'react';
import {
  CloudDrizzleIcon,
  CloudFogIcon,
  CloudIcon,
  CloudLightningIcon,
  CloudSnowIcon,
  CloudSunIcon,
  MoonIcon,
  SunIcon,
  WindIcon } from
'lucide-react';
import type { ConditionId } from '../types/weather';

const map: Record<ConditionId, React.ComponentType<{className?: string;strokeWidth?: number;}>> = {
  'clear-day': SunIcon,
  'clear-night': MoonIcon,
  'partly-cloudy': CloudSunIcon,
  cloudy: CloudIcon,
  rain: CloudDrizzleIcon,
  thunderstorm: CloudLightningIcon,
  snow: CloudSnowIcon,
  fog: CloudFogIcon,
  windy: WindIcon
};

interface WeatherIconProps {
  condition: ConditionId;
  className?: string;
  strokeWidth?: number;
}

export function WeatherIcon({ condition, className, strokeWidth = 1.5 }: WeatherIconProps) {
  const Icon = map[condition];
  return <Icon className={className} strokeWidth={strokeWidth} />;
}