import React, { type ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  Easing,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { tendColors, tendRadius } from '../constants/tendTheme';

/** Rose mesh palette — matches Figma GradientStage/Mesh */
const MESH_LAYERS = [
  ['#FFFAF8', '#F7E8EC', '#F0DDE4'],
  ['#FFF5F3', '#F5E0E6', '#EBD0DA'],
  ['#FFFBF9', '#F2E6EA', '#E8D4DC'],
] as const;

const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);

export interface AnimatedGradientStageProps {
  children?: ReactNode;
  /** card = rounded stage; full = edge-to-edge hero */
  variant?: 'card' | 'full';
  style?: StyleProp<ViewStyle>;
}

/**
 * Soft moving mesh wash — expo-linear-gradient + Reanimated crossfade.
 * Figma: GradientStage/Mesh on Components page.
 */
export function AnimatedGradientStage({
  children,
  variant = 'card',
  style,
}: AnimatedGradientStageProps): React.JSX.Element {
  const progress = useSharedValue(0);

  React.useEffect(() => {
    progress.value = withRepeat(
      withTiming(1, { duration: 10_000, easing: Easing.inOut(Easing.sin) }),
      -1,
      true,
    );
  }, [progress]);

  const washStyle = useAnimatedStyle(() => ({
    opacity: 0.55 + progress.value * 0.25,
  }));

  const blobAStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      progress.value,
      [0, 0.5, 1],
      ['rgba(155, 107, 122, 0.22)', 'rgba(184, 137, 154, 0.18)', 'rgba(155, 107, 122, 0.24)'],
    ),
    transform: [
      { translateX: progress.value * 12 - 6 },
      { translateY: progress.value * 8 - 4 },
    ],
  }));

  const blobBStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      progress.value,
      [0, 0.5, 1],
      ['rgba(245, 237, 237, 0.85)', 'rgba(255, 235, 238, 0.7)', 'rgba(245, 237, 237, 0.9)'],
    ),
    transform: [
      { translateX: 6 - progress.value * 14 },
      { translateY: progress.value * 10 - 5 },
    ],
  }));

  const isCard = variant === 'card';

  return (
    <View
      style={[
        styles.root,
        isCard ? styles.card : styles.full,
        style,
      ]}
    >
      <LinearGradient
        colors={[...MESH_LAYERS[0]]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <AnimatedLinearGradient
        colors={[...MESH_LAYERS[1]]}
        start={{ x: 1, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={[StyleSheet.absoluteFill, washStyle]}
      />
      <Animated.View style={[styles.blob, styles.blobA, blobAStyle]} />
      <Animated.View style={[styles.blob, styles.blobB, blobBStyle]} />
      {children ? <View style={styles.content}>{children}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    overflow: 'hidden',
    backgroundColor: tendColors.background.gradientStart,
  },
  card: {
    borderRadius: tendRadius.lg + 8,
  },
  full: {
    borderRadius: 0,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  blob: {
    position: 'absolute',
    borderRadius: 999,
  },
  blobA: {
    width: '72%',
    height: '55%',
    top: '-5%',
    left: '-10%',
  },
  blobB: {
    width: '68%',
    height: '50%',
    bottom: '-8%',
    right: '-12%',
  },
});
