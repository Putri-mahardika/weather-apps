import type { ConditionId } from '../types/weather';

export type ThemeVars = Record<string, string>;

const theme = (
canvas: string,
surface: string,
surfaceAlt: string,
line: string,
ink: string,
inkMuted: string,
inkFaint: string,
accent: string,
accentInk: string,
warn: string)
: ThemeVars => ({
  '--canvas': canvas,
  '--surface': surface,
  '--surface-alt': surfaceAlt,
  '--line': line,
  '--ink': ink,
  '--ink-muted': inkMuted,
  '--ink-faint': inkFaint,
  '--accent': accent,
  '--accent-ink': accentInk,
  '--warn': warn
});

export const conditionThemes: Record<ConditionId, ThemeVars> = {
  'clear-day': theme(
    '#D9EAF9', '#FFFFFF', '#EEF6FD', '#C3DCF0',
    '#0C2C46', '#4A6B85', '#8AA5B9', '#E08700', '#FFFFFF', '#B4451C'
  ),
  'partly-cloudy': theme(
    '#E1EBF3', '#FFFFFF', '#EFF4F9', '#C9D8E4',
    '#12303F', '#4C6577', '#8CA0AE', '#1E6FA8', '#FFFFFF', '#A8451D'
  ),
  cloudy: theme(
    '#E1E4E7', '#FAFBFB', '#EDEFF1', '#CBD1D6',
    '#22272C', '#556069', '#8B959C', '#3C6E8F', '#FFFFFF', '#9C4520'
  ),
  fog: theme(
    '#DEDFDC', '#F7F7F6', '#EAEAE7', '#C9CAC5',
    '#26292A', '#565B5B', '#8C918F', '#4F6F6B', '#FFFFFF', '#95491F'
  ),
  snow: theme(
    '#E9F2F8', '#FFFFFF', '#F2F8FC', '#CBDDE8',
    '#16272F', '#4A6470', '#8AA0AA', '#2C7B9E', '#FFFFFF', '#A0461F'
  ),
  windy: theme(
    '#E6EDE9', '#FFFFFF', '#F0F5F2', '#C9D8D0',
    '#132A22', '#4A6459', '#89A093', '#1F7A5A', '#FFFFFF', '#A0491F'
  ),
  rain: theme(
    '#152534', '#213648', '#1B2E40', '#33495E',
    '#EAF2F8', '#A6BCCD', '#71889B', '#59B5EA', '#0A1B27', '#F0A04B'
  ),
  thunderstorm: theme(
    '#14141D', '#1F1F2B', '#1A1A25', '#333346',
    '#F1EFFA', '#ADAAC4', '#7C7996', '#F5C63D', '#1B1B12', '#FF8A5B'
  ),
  'clear-night': theme(
    '#0E1526', '#1A2338', '#151D30', '#2B3550',
    '#EAEFFA', '#A3B0CC', '#74809C', '#8DA8F5', '#0B1224', '#F2A65A'
  )
};

export const isDarkCondition = (condition: ConditionId): boolean =>
condition === 'rain' || condition === 'thunderstorm' || condition === 'clear-night';

export const conditionLabel: Record<ConditionId, string> = {
  'clear-day': 'Cerah',
  'clear-night': 'Malam Cerah',
  'partly-cloudy': 'Berawan Sebagian',
  cloudy: 'Berawan',
  rain: 'Hujan',
  thunderstorm: 'Badai Petir',
  snow: 'Bersalju',
  fog: 'Berkabut',
  windy: 'Berangin'
};