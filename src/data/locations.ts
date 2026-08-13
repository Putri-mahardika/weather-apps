import type { ConditionId, WeatherAlert } from '../types/weather';

export interface CityProfile {
  id: string;
  name: string;
  region: string;
  country: string;
  lat: number;
  lon: number;
  seed: number;
  /** Local clock at "now" */
  localHour: number;
  localMinute: number;
  /** Average daily temperature in Celsius */
  baseTemp: number;
  /** Half of the day/night swing */
  swing: number;
  condition: ConditionId;
  humidity: number;
  windKph: number;
  windDeg: number;
  gustKph: number;
  pressureHpa: number;
  visibilityKm: number;
  uvMax: number;
  cloudCover: number;
  aqi: number;
  pm25: number;
  pm10: number;
  o3: number;
  no2: number;
  sunriseHour: number;
  sunsetHour: number;
  summary: string;
  alerts: WeatherAlert[];
}

export const cities: CityProfile[] = [
  {
    id: 'jakarta',
    name: 'Jakarta',
    region: 'DKI Jakarta',
    country: 'Indonesia',
    lat: -6.2088,
    lon: 106.8456,
    seed: 12,
    localHour: 15,
    localMinute: 24,
    baseTemp: 30,
    swing: 4,
    condition: 'thunderstorm',
    humidity: 78,
    windKph: 17,
    windDeg: 205,
    gustKph: 38,
    pressureHpa: 1006,
    visibilityKm: 6,
    uvMax: 9,
    cloudCover: 88,
    aqi: 132,
    pm25: 48,
    pm10: 72,
    o3: 31,
    no2: 26,
    sunriseHour: 5.9,
    sunsetHour: 18.1,
    summary: 'Badai petir sore, reda menjelang malam',
    alerts: [
      {
        id: 'jkt-1',
        severity: 'warning',
        title: 'Peringatan hujan lebat & petir',
        detail: 'Potensi hujan intensitas tinggi disertai angin kencang di wilayah Jakarta Selatan dan Timur.',
        until: 'berlaku sampai 21.00'
      }
    ]
  },
  {
    id: 'bandung',
    name: 'Bandung',
    region: 'Jawa Barat',
    country: 'Indonesia',
    lat: -6.9175,
    lon: 107.6191,
    seed: 47,
    localHour: 15,
    localMinute: 24,
    baseTemp: 23,
    swing: 5,
    condition: 'rain',
    humidity: 84,
    windKph: 11,
    windDeg: 140,
    gustKph: 22,
    pressureHpa: 1011,
    visibilityKm: 8,
    uvMax: 7,
    cloudCover: 92,
    aqi: 61,
    pm25: 19,
    pm10: 34,
    o3: 22,
    no2: 14,
    sunriseHour: 5.8,
    sunsetHour: 18.0,
    summary: 'Gerimis panjang sepanjang sore',
    alerts: []
  },
  {
    id: 'bali',
    name: 'Denpasar',
    region: 'Bali',
    country: 'Indonesia',
    lat: -8.6705,
    lon: 115.2126,
    seed: 83,
    localHour: 16,
    localMinute: 24,
    baseTemp: 29,
    swing: 4,
    condition: 'partly-cloudy',
    humidity: 70,
    windKph: 21,
    windDeg: 95,
    gustKph: 33,
    pressureHpa: 1009,
    visibilityKm: 14,
    uvMax: 10,
    cloudCover: 45,
    aqi: 34,
    pm25: 8,
    pm10: 17,
    o3: 26,
    no2: 6,
    sunriseHour: 6.2,
    sunsetHour: 18.4,
    summary: 'Cerah berawan, angin laut segar',
    alerts: [
      {
        id: 'dps-1',
        severity: 'advisory',
        title: 'Gelombang tinggi di perairan selatan',
        detail: 'Tinggi gelombang 2.0 – 3.5 meter. Nelayan dan wisata air diimbau berhati-hati.',
        until: 'berlaku sampai besok 06.00'
      }
    ]
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    region: 'Kantō',
    country: 'Jepang',
    lat: 35.6762,
    lon: 139.6503,
    seed: 155,
    localHour: 17,
    localMinute: 24,
    baseTemp: 2,
    swing: 5,
    condition: 'snow',
    humidity: 66,
    windKph: 14,
    windDeg: 320,
    gustKph: 29,
    pressureHpa: 1021,
    visibilityKm: 5,
    uvMax: 2,
    cloudCover: 80,
    aqi: 42,
    pm25: 11,
    pm10: 21,
    o3: 30,
    no2: 12,
    sunriseHour: 6.7,
    sunsetHour: 16.7,
    summary: 'Salju ringan, dingin menusuk saat malam',
    alerts: []
  },
  {
    id: 'sydney',
    name: 'Sydney',
    region: 'New South Wales',
    country: 'Australia',
    lat: -33.8688,
    lon: 151.2093,
    seed: 211,
    localHour: 19,
    localMinute: 24,
    baseTemp: 21,
    swing: 6,
    condition: 'clear-night',
    humidity: 55,
    windKph: 9,
    windDeg: 25,
    gustKph: 16,
    pressureHpa: 1016,
    visibilityKm: 18,
    uvMax: 8,
    cloudCover: 8,
    aqi: 21,
    pm25: 5,
    pm10: 12,
    o3: 19,
    no2: 4,
    sunriseHour: 6.0,
    sunsetHour: 17.8,
    summary: 'Langit bersih, malam yang nyaman',
    alerts: []
  },
  {
    id: 'london',
    name: 'London',
    region: 'England',
    country: 'Inggris',
    lat: 51.5074,
    lon: -0.1278,
    seed: 264,
    localHour: 9,
    localMinute: 24,
    baseTemp: 9,
    swing: 4,
    condition: 'fog',
    humidity: 91,
    windKph: 8,
    windDeg: 260,
    gustKph: 15,
    pressureHpa: 1013,
    visibilityKm: 1.2,
    uvMax: 1,
    cloudCover: 96,
    aqi: 55,
    pm25: 16,
    pm10: 25,
    o3: 18,
    no2: 22,
    sunriseHour: 7.6,
    sunsetHour: 16.4,
    summary: 'Kabut tebal pagi, membaik siang hari',
    alerts: [
      {
        id: 'ldn-1',
        severity: 'watch',
        title: 'Jarak pandang rendah',
        detail: 'Kabut menurunkan jarak pandang hingga di bawah 200 m di beberapa ruas jalan.',
        until: 'berlaku sampai 11.00'
      }
    ]
  },
  {
    id: 'cairo',
    name: 'Kairo',
    region: 'Governorat Kairo',
    country: 'Mesir',
    lat: 30.0444,
    lon: 31.2357,
    seed: 318,
    localHour: 11,
    localMinute: 24,
    baseTemp: 33,
    swing: 8,
    condition: 'clear-day',
    humidity: 24,
    windKph: 26,
    windDeg: 350,
    gustKph: 44,
    pressureHpa: 1008,
    visibilityKm: 11,
    uvMax: 11,
    cloudCover: 4,
    aqi: 98,
    pm25: 35,
    pm10: 88,
    o3: 44,
    no2: 19,
    sunriseHour: 6.4,
    sunsetHour: 17.9,
    summary: 'Terik dan kering, angin gurun berdebu',
    alerts: []
  }
];