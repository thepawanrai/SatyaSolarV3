export const THEME_PALETTE = {
  brand: {
    solarYellow: '#FBD40B',
    goldenYellow: '#E5BE00',
    sunlightYellow: '#FDE45C',
    natureGreen: '#217B3F',
    deepForestGreen: '#175E2E',
    freshGreen: '#63A838',
    paleGreen: '#EAF5EE',
    polarWhite: '#FFFFFF',
    polarSurface: '#F8FAFC',
    marineNavy: '#164059',
    deepNavy: '#102F42',
    slateGrey: '#5B6B7C',
    white: '#FFFFFF',
  },
  light: {
    background: '#FFFFFF',
    secondaryBackground: '#F8FAFC',
    card: '#FFFFFF',
    text: '#164059',
    secondaryText: '#5B6B7C',
    primaryAccent: '#FBD40B',
    supportingAccent: '#217B3F',
  },
  dark: {
    background: '#111827',
    secondaryBackground: '#1F2937',
    card: '#263244',
    text: '#F9FAFB',
    secondaryText: '#CBD5E1',
    primaryAccent: '#FBD40B',
    supportingAccent: '#63A838',
  },
} as const;

export type ThemeMode = 'light' | 'dark';
