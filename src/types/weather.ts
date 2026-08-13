export type ConditionId =
'clear-day' |
'clear-night' |
'partly-cloudy' |
'cloudy' |
'rain' |
'thunderstorm' |
'snow' |
'fog' |
'windy';

export type Unit = 'c' | 'f';

export interface HourPoint {
  /** 0 - 23 local hour */
  hour: number;
  /** Celsius */
  temp: number;
  feelsLike: number;
  condition: ConditionId;
  /** 0 - 100 */
  precipChance: number;
  /** mm */
  precipAmount: number;
  windKph: number;
  humidity: number;
}

export interface DayForecast {
  /** ISO date */
  date: string;
  label: string;
  min: number;
  max: number;
  condition: ConditionId;
  precipChance: number;
  windKph: number;
  humidity: number;
  uv: number;
  sunrise: string;
  sunset: string;
  summary: string;
}

export interface AirQuality {
  aqi: number;
  label: string;
  pm25: number;
  pm10: number;
  o3: number;
  no2: number;
}

export interface WeatherAlert {
  id: string;
  severity: 'advisory' | 'watch' | 'warning';
  title: string;
  detail: string;
  until: string;
}

export interface CurrentWeather {
  temp: number;
  feelsLike: number;
  condition: ConditionId;
  summary: string;
  humidity: number;
  windKph: number;
  windDeg: number;
  gustKph: number;
  pressureHpa: number;
  visibilityKm: number;
  dewPoint: number;
  uv: number;
  cloudCover: number;
  high: number;
  low: number;
}

export interface LocationWeather {
  id: string;
  name: string;
  region: string;
  country: string;
  localHour: number;
  localMinute: number;
  timeLabel: string;
  current: CurrentWeather;
  hourly: HourPoint[];
  daily: DayForecast[];
  air: AirQuality;
  alerts: WeatherAlert[];
}