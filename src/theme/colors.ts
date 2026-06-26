export const colors = {
  primary: '#211F60',
  primaryLight: '#2E2B80',
  primaryDark: '#171540',

  accent: '#F36C21',
  accentLight: '#FF8A4C',
  accentDark: '#D45A15',
  accentGlow: 'rgba(243, 108, 33, 0.15)',

  background: '#0A0A1A',
  surface: '#141428',
  surfaceLight: '#1E1E3A',
  surfaceElevated: '#252548',
  surfaceBorder: 'rgba(255, 255, 255, 0.06)',

  textPrimary: '#FFFFFF',
  textSecondary: '#9CA3AF',
  textTertiary: '#6B7280',
  textMuted: '#4B5563',

  success: '#10B981',
  successLight: 'rgba(16, 185, 129, 0.12)',
  danger: '#EF4444',
  dangerLight: 'rgba(239, 68, 68, 0.12)',
  warning: '#F59E0B',
  info: '#3B82F6',

  skeletonBase: '#1E1E3A',
  skeletonHighlight: '#2A2A4E',

  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',
  overlay: 'rgba(0, 0, 0, 0.5)',
} as const;

export type ColorKey = keyof typeof colors;
