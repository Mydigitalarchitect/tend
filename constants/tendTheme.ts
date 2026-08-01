/**
 * Tend design tokens — synced with Figma TabBar/Floating (6:110) and UX brief.
 * @see tend/docs/UX_FRONTEND_DESIGN_BRIEF.md
 */

export const tendColors = {
  background: {
    app: '#FBF9F8',
    gradientStart: '#FFFFFF',
    gradientEnd: '#F5EDED',
  },
  surface: {
    base: '#FFFFFF',
    muted: '#F8F4F4',
    indicator: '#F5EDED',
  },
  brand: {
    primary: '#9B6B7A',
    secondary: '#B8899A',
  },
  accent: {
    growth: '#6B8F7A',
  },
  text: {
    primary: '#1A1A1A',
    secondary: '#4A4A4A',
    muted: '#9A9A9A',
    inverse: '#FFFFFF',
  },
  border: {
    subtle: '#E8E0E2',
    strong: '#D4C8CC',
  },
  shadow: {
    tabBar: 'rgba(155, 107, 122, 0.12)',
  },
} as const;

export const tendSpacing = {
  screenX: 24,
  screenBottom: 34,
} as const;

export const tendRadius = {
  md: 12,
  lg: 16,
  pill: 24,
  tabBar: 32,
} as const;

/** Figma TabBar/Floating5 — 369×72, 5 tabs, glow pill + icon bloom */
export const tendTabBar = {
  width: 369,
  height: 72,
  tabCount: 5,
  paddingHorizontal: 6,
  itemWidth: 71,
  indicatorHeight: 56,
  indicatorRadius: 28,
  horizontalInset: 12,
  bottomInset: 28,
  shadowOffsetY: 12,
  shadowRadius: 32,
  shadowOpacity: 0.18,
  transitionMs: 380,
  indicatorSpring: {
    damping: 16,
    stiffness: 200,
    mass: 0.75,
  },
  pressScale: 0.9,
  activeIconScale: 1.06,
} as const;

export const tendType = {
  label: {
    fontSize: 11,
    letterSpacing: 1.4,
    lineHeight: 14,
  },
  body: {
    fontSize: 16,
    lineHeight: 26,
  },
  headline: {
    fontSize: 28,
    lineHeight: 36,
    letterSpacing: -0.3,
  },
  display: {
    fontSize: 32,
    lineHeight: 40,
    letterSpacing: -0.4,
  },
} as const;

/** InnerPlay pattern: cozy serif headlines + Manrope UI */
export const tendFonts = {
  /** Lora in Figma + Expo; Georgia on iOS via tendDisplayFont() helper */
  display: 'Lora_400Regular',
  displayMedium: 'Lora_500Medium',
  regular: 'Manrope_400Regular',
  medium: 'Manrope_500Medium',
  semiBold: 'Manrope_600SemiBold',
  bold: 'Manrope_700Bold',
} as const;

export type TendTabId = 'home' | 'journal' | 'patterns' | 'connect' | 'profile';

export interface TendTabConfig {
  id: TendTabId;
  label: string;
  route: string;
}

export const tendTabs: TendTabConfig[] = [
  { id: 'home', label: 'Home', route: '/(tabs)/home' },
  { id: 'journal', label: 'Journal', route: '/(tabs)/journal' },
  { id: 'patterns', label: 'Patterns', route: '/(tabs)/patterns' },
  { id: 'connect', label: 'Connect', route: '/(tabs)/connect' },
  { id: 'profile', label: 'Profile', route: '/(tabs)/profile' },
];
