export const theme = {
  colors: {
    background: '#f2f2f7',
    surface: '#ffffff',
    primary: '#0a84ff',
    text: '#1c1c1e',
    textMuted: '#8e8e93',
    border: '#e5e5ea',
    danger: '#ff3b30',
    warning: '#ff9500',
    onPrimary: '#ffffff',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
  },
  radius: {
    sm: 8,
    md: 12,
    lg: 16,
  },
  fontSize: {
    sm: 13,
    md: 15,
    lg: 17,
    xl: 20,
    xxl: 22,
  },
} as const;

export type AppTheme = typeof theme;
