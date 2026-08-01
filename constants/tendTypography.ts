import { Platform, type TextStyle } from 'react-native';
import { tendFonts, tendType } from '../constants/tendTheme';

/** Cozy display face — Lora in Expo, Georgia on iOS (InnerPlay onboarding parity). */
export function tendDisplayFont(weight: 'regular' | 'medium' = 'regular'): string {
  if (weight === 'medium') return tendFonts.displayMedium;
  return Platform.select({
    ios: 'Georgia',
    android: tendFonts.display,
    default: tendFonts.display,
  }) as string;
}

export const tendTextStyles = {
  display: {
    fontFamily: tendDisplayFont('regular'),
    fontSize: tendType.display.fontSize,
    lineHeight: tendType.display.lineHeight,
    letterSpacing: tendType.display.letterSpacing,
  } satisfies TextStyle,
  headline: {
    fontFamily: tendDisplayFont('regular'),
    fontSize: tendType.headline.fontSize,
    lineHeight: tendType.headline.lineHeight,
    letterSpacing: tendType.headline.letterSpacing,
  } satisfies TextStyle,
  cardTitle: {
    fontFamily: tendDisplayFont('medium'),
    fontSize: 22,
    lineHeight: 30,
    letterSpacing: -0.2,
  } satisfies TextStyle,
  body: {
    fontFamily: tendFonts.regular,
    fontSize: tendType.body.fontSize,
    lineHeight: tendType.body.lineHeight,
  } satisfies TextStyle,
  label: {
    fontFamily: tendFonts.bold,
    fontSize: tendType.label.fontSize,
    lineHeight: tendType.label.lineHeight,
    letterSpacing: tendType.label.letterSpacing,
    textTransform: 'uppercase',
  } satisfies TextStyle,
  button: {
    fontFamily: tendFonts.semiBold,
    fontSize: 16,
    letterSpacing: 0.3,
  } satisfies TextStyle,
  link: {
    fontFamily: tendFonts.medium,
    fontSize: 16,
  } satisfies TextStyle,
} as const;
