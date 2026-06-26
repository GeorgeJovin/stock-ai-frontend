export const fonts = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semiBold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
} as const;

export const typography = {
  displayLarge: {
    fontSize: 32,
    lineHeight: 40,
    fontFamily: fonts.bold,
  },
  displayMedium: {
    fontSize: 28,
    lineHeight: 36,
    fontFamily: fonts.bold,
  },

  h1: {
    fontSize: 24,
    lineHeight: 32,
    fontFamily: fonts.bold,
  },
  h2: {
    fontSize: 20,
    lineHeight: 28,
    fontFamily: fonts.semiBold,
  },
  h3: {
    fontSize: 18,
    lineHeight: 24,
    fontFamily: fonts.semiBold,
  },

  bodyLarge: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: fonts.regular,
  },
  bodyMedium: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.regular,
  },
  bodySmall: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.regular,
  },

  labelLarge: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.medium,
  },
  labelMedium: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.medium,
  },
  labelSmall: {
    fontSize: 10,
    lineHeight: 14,
    fontFamily: fonts.medium,
  },

  monoLarge: {
    fontSize: 24,
    lineHeight: 32,
    fontFamily: fonts.bold,
  },
  monoMedium: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: fonts.semiBold,
  },
  monoSmall: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.medium,
  },
} as const;
