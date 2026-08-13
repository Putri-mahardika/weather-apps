import {
  BikeIcon,
  DropletsIcon,
  ShirtIcon,
  SparklesIcon,
  SunIcon,
  UmbrellaIcon,
  WindIcon } from
'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { LocationWeather } from '../types/weather';

export interface AdviceItem {
  label: string;
  text: string;
  icon: LucideIcon;
}

/** Three human-sized suggestions derived from the current conditions. */
export function advice(location: LocationWeather): AdviceItem[] {
  const { current, hourly } = location;
  const rainSoon = hourly.slice(0, 6).some((h) => h.precipChance > 55);
  const items: AdviceItem[] = [];

  items.push(
    current.temp >= 28 ?
    { label: 'Pakaian', text: 'Bahan tipis dan menyerap keringat, hindari warna gelap.', icon: ShirtIcon } :
    current.temp <= 8 ?
    { label: 'Pakaian', text: 'Lapisan tebal, sarung tangan, dan penutup telinga.', icon: ShirtIcon } :
    { label: 'Pakaian', text: 'Kaus dengan jaket tipis sudah cukup nyaman.', icon: ShirtIcon }
  );

  items.push(
    rainSoon ?
    { label: 'Bawa payung', text: 'Peluang hujan tinggi dalam 6 jam ke depan.', icon: UmbrellaIcon } :
    current.uv >= 8 ?
    { label: 'Tabir surya', text: `Indeks UV ${current.uv}, oleskan ulang tiap 2 jam.`, icon: SunIcon } :
    current.humidity >= 85 ?
    { label: 'Lembap', text: 'Udara pengap, minum lebih sering dari biasanya.', icon: DropletsIcon } :
    { label: 'Hidrasi', text: 'Target 8 gelas air, udara cukup bersahabat hari ini.', icon: DropletsIcon }
  );

  items.push(
    current.windKph >= 24 ?
    { label: 'Angin kencang', text: 'Kurangi aktivitas di ketinggian dan amankan barang ringan.', icon: WindIcon } :
    current.condition === 'thunderstorm' ?
    { label: 'Tunda dulu', text: 'Bukan waktu yang tepat untuk kegiatan luar ruang.', icon: SparklesIcon } :
    { label: 'Aktivitas', text: 'Jam terbaik bersepeda atau lari sore ini.', icon: BikeIcon }
  );

  return items;
}