import { addDays, format } from 'date-fns';
import type { CityProfile } from '../data/locations';
import type {
  AirQuality,
  ConditionId,
  DayForecast,
  HourPoint,
  LocationWeather
} from '../types/weather';

const round1 = (n: number): number => Math.round(n * 10) / 10;

// Helper konversi WMO Code ke ConditionId
function mapWmoToCondition(code: number, isDayInput: number | boolean = 1): ConditionId {
  const isDay = Boolean(isDayInput);
  if (code === 0) return isDay ? 'clear-day' : 'clear-night';
  if (code >= 1 && code <= 3) return 'partly-cloudy';
  if (code === 45 || code === 48) return 'fog';
  if (code >= 51 && code <= 67) return 'rain';
  if (code >= 71 && code <= 77) return 'snow';
  if (code >= 80 && code <= 82) return 'rain';
  if (code >= 85 && code <= 86) return 'snow';
  if (code >= 95 && code <= 99) return 'thunderstorm';
  return 'cloudy';
}

const daySummaries: Record<ConditionId, string> = {
  'clear-day': 'Langit terbuka sepanjang hari, cocok untuk keluar rumah.',
  'clear-night': 'Malam bersih tanpa awan, bintang terlihat jelas.',
  'partly-cloudy': 'Awan datang dan pergi, sinar matahari masih dominan.',
  cloudy: 'Tertutup awan hampir sepanjang hari, teduh dan lembap.',
  fog: 'Kabut pekat di pagi hari, jarak pandang terbatas.',
  windy: 'Angin kencang bertiup terus-menerus, terasa lebih sejuk.',
  rain: 'Hujan turun berkala, siapkan payung sepanjang hari.',
  thunderstorm: 'Badai petir dengan hujan deras, hindari ruang terbuka.',
  snow: 'Salju turun perlahan, jalanan berpotensi licin.'
};

function aqiLabel(aqi: number): string {
  if (aqi <= 50) return 'Baik';
  if (aqi <= 100) return 'Sedang';
  if (aqi <= 150) return 'Tidak sehat bagi kelompok sensitif';
  if (aqi <= 200) return 'Tidak sehat';
  return 'Sangat tidak sehat';
}

export const decimalHourToLabel = (value: number): string => {
  const h = Math.floor(value);
  const m = Math.round((value - h) * 60);
  return `${String(h).padStart(2, '0')}.${String(m).padStart(2, '0')}`;
};

// 1. Fungsi versi Async (Fetch dari Open-Meteo API)
export async function fetchLiveLocationWeather(p: CityProfile): Promise<LocationWeather> {
  const { lat, lon } = p;

  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,wind_gusts_10m&hourly=temperature_2m,relative_humidity_2m,dew_point_2m,apparent_temperature,precipitation_probability,precipitation,weather_code,visibility,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_probability_max&timezone=auto`;
  const airQualityUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=us_aqi,pm10,pm2_5,nitrogen_dioxide,ozone&timezone=auto`;

  const [weatherRes, airRes] = await Promise.all([
    fetch(weatherUrl),
    fetch(airQualityUrl)
  ]);

  if (!weatherRes.ok) throw new Error('Gagal mengambil data cuaca');

  const weatherData = await weatherRes.json();
  const airData = airRes.ok ? await airRes.json() : null;

  const currentApi = weatherData.current;
  const hourlyApi = weatherData.hourly;
  const dailyApi = weatherData.daily;

  const hourly: HourPoint[] = hourlyApi.time.slice(0, 24).map((timeStr: string, idx: number) => {
    const dateObj = new Date(timeStr);
    const hour = dateObj.getHours();
    const temp = round1(hourlyApi.temperature_2m[idx]);
    const feelsLike = round1(hourlyApi.apparent_temperature[idx]);
    const condition = mapWmoToCondition(hourlyApi.weather_code[idx], currentApi.is_day);
    const precipChance = hourlyApi.precipitation_probability[idx] || 0;
    const precipAmount = round1(hourlyApi.precipitation[idx] || 0);
    const windKph = Math.round(hourlyApi.wind_speed_10m[idx]);
    const humidity = hourlyApi.relative_humidity_2m[idx];

    return { hour, temp, feelsLike, condition, precipChance, precipAmount, windKph, humidity };
  });

  const daily: DayForecast[] = dailyApi.time.slice(0, 7).map((dateStr: string, idx: number) => {
    const dateObj = new Date(dateStr);
    const condition = mapWmoToCondition(dailyApi.weather_code[idx], 1);
    const sunriseDate = new Date(dailyApi.sunrise[idx]);
    const sunsetDate = new Date(dailyApi.sunset[idx]);

    const sunriseStr = `${String(sunriseDate.getHours()).padStart(2, '0')}.${String(sunriseDate.getMinutes()).padStart(2, '0')}`;
    const sunsetStr = `${String(sunsetDate.getHours()).padStart(2, '0')}.${String(sunsetDate.getMinutes()).padStart(2, '0')}`;

    return {
      date: dateStr,
      label: idx === 0 ? 'Hari ini' : idx === 1 ? 'Besok' : format(dateObj, 'EEEE'),
      min: Math.round(dailyApi.temperature_2m_min[idx]),
      max: Math.round(dailyApi.temperature_2m_max[idx]),
      condition,
      precipChance: dailyApi.precipitation_probability_max[idx] || 0,
      windKph: Math.round(hourly[0]?.windKph || p.windKph),
      humidity: hourly[0]?.humidity || p.humidity,
      uv: Math.round(dailyApi.uv_index_max[idx] || 0),
      sunrise: sunriseStr,
      sunset: sunsetStr,
      summary: daySummaries[condition] || 'Prakiraan cuaca harian.'
    };
  });

  const currentAir = airData?.current;
  const aqiVal = currentAir?.us_aqi ? Math.round(currentAir.us_aqi) : p.aqi;
  const air: AirQuality = {
    aqi: aqiVal,
    label: aqiLabel(aqiVal),
    pm25: currentAir?.pm2_5 ? round1(currentAir.pm2_5) : p.pm25,
    pm10: currentAir?.pm10 ? round1(currentAir.pm10) : p.pm10,
    o3: currentAir?.ozone ? round1(currentAir.ozone) : p.o3,
    no2: currentAir?.nitrogen_dioxide ? round1(currentAir.nitrogen_dioxide) : p.no2
  };

  const currentCondition = mapWmoToCondition(currentApi.weather_code, currentApi.is_day);
  const now = new Date();

  return {
    id: p.id,
    name: p.name,
    region: p.region,
    country: p.country,
    localHour: now.getHours(),
    localMinute: now.getMinutes(),
    timeLabel: `${String(now.getHours()).padStart(2, '0')}.${String(now.getMinutes()).padStart(2, '0')}`,
    current: {
      temp: round1(currentApi.temperature_2m),
      feelsLike: round1(currentApi.apparent_temperature),
      condition: currentCondition,
      summary: daySummaries[currentCondition] || p.summary,
      humidity: currentApi.relative_humidity_2m,
      windKph: Math.round(currentApi.wind_speed_10m),
      windDeg: currentApi.wind_direction_10m,
      gustKph: Math.round(currentApi.wind_gusts_10m || currentApi.wind_speed_10m),
      pressureHpa: Math.round(currentApi.pressure_msl),
      visibilityKm: round1((hourlyApi.visibility?.[0] || 10000) / 1000),
      dewPoint: round1(hourlyApi.dew_point_2m?.[0] || (currentApi.temperature_2m - (100 - currentApi.relative_humidity_2m) / 5)),
      uv: Math.round(dailyApi.uv_index_max[0] || 0),
      cloudCover: currentApi.cloud_cover,
      high: daily[0].max,
      low: daily[0].min
    },
    hourly,
    daily,
    air,
    alerts: p.alerts
  };
}

// 2. Fungsi versi Sync (Fallback awal agar tidak merusak ekspor bawaan)
export function buildLocationWeather(p: CityProfile): LocationWeather {
  const today = new Date();
  const hourly: HourPoint[] = Array.from({ length: 24 }, (_, i) => ({
    hour: i,
    temp: p.baseTemp,
    feelsLike: p.baseTemp,
    condition: p.condition,
    precipChance: 10,
    precipAmount: 0,
    windKph: p.windKph,
    humidity: p.humidity
  }));

  const daily: DayForecast[] = Array.from({ length: 7 }, (_, i) => ({
    date: format(addDays(today, i), 'yyyy-MM-dd'),
    label: i === 0 ? 'Hari ini' : i === 1 ? 'Besok' : format(addDays(today, i), 'EEEE'),
    min: p.baseTemp - 2,
    max: p.baseTemp + 4,
    condition: p.condition,
    precipChance: 10,
    windKph: p.windKph,
    humidity: p.humidity,
    uv: p.uvMax,
    sunrise: `${p.sunriseHour}.00`,
    sunset: `${p.sunsetHour}.00`,
    summary: daySummaries[p.condition]
  }));

  return {
    id: p.id,
    name: p.name,
    region: p.region,
    country: p.country,
    localHour: p.localHour,
    localMinute: p.localMinute,
    timeLabel: `${String(p.localHour).padStart(2, '0')}.${String(p.localMinute).padStart(2, '0')}`,
    current: {
      temp: p.baseTemp,
      feelsLike: p.baseTemp,
      condition: p.condition,
      summary: p.summary,
      humidity: p.humidity,
      windKph: p.windKph,
      windDeg: p.windDeg,
      gustKph: p.gustKph,
      pressureHpa: p.pressureHpa,
      visibilityKm: p.visibilityKm,
      dewPoint: round1(p.baseTemp - (100 - p.humidity) / 5),
      uv: p.uvMax,
      cloudCover: p.cloudCover,
      high: p.baseTemp + 4,
      low: p.baseTemp - 2
    },
    hourly,
    daily,
    air: {
      aqi: p.aqi,
      label: aqiLabel(p.aqi),
      pm25: p.pm25,
      pm10: p.pm10,
      o3: p.o3,
      no2: p.no2
    },
    alerts: p.alerts
  };
}

export const sunTimes = (p: CityProfile) => ({
  sunrise: p.sunriseHour,
  sunset: p.sunsetHour
});