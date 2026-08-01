import React, { useCallback, useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import {
  tendColors,
  tendFonts,
  tendTabBar,
  tendTabs,
  type TendTabId,
} from '../constants/tendTheme';

type TabIconName = keyof typeof Ionicons.glyphMap;

const TAB_ICONS: Record<TendTabId, { active: TabIconName; inactive: TabIconName }> = {
  home: { active: 'home', inactive: 'home-outline' },
  journal: { active: 'book', inactive: 'book-outline' },
  patterns: { active: 'sparkles', inactive: 'sparkles-outline' },
  connect: { active: 'people', inactive: 'people-outline' },
  profile: { active: 'person-circle', inactive: 'person-circle-outline' },
};

const TAB_ORDER: TendTabId[] = ['home', 'journal', 'patterns', 'connect', 'profile'];

function resolveActiveTab(routeName: string): TendTabId {
  if (routeName.includes('journal')) return 'journal';
  if (routeName.includes('patterns')) return 'patterns';
  if (routeName.includes('connect')) return 'connect';
  if (routeName.includes('profile')) return 'profile';
  return 'home';
}

interface TabItemProps {
  tabId: TendTabId;
  label: string;
  isActive: boolean;
  itemWidth: number;
  onPress: () => void;
}

function TabItem({
  tabId,
  label,
  isActive,
  itemWidth,
  onPress,
}: TabItemProps): React.ReactElement {
  const pressScale = useSharedValue(1);
  const activeProgress = useSharedValue(isActive ? 1 : 0);
  const bloomScale = useSharedValue(isActive ? 1 : 0.6);

  useEffect(() => {
    activeProgress.value = withTiming(isActive ? 1 : 0, { duration: tendTabBar.transitionMs });
    bloomScale.value = withSpring(isActive ? 1 : 0.6, tendTabBar.indicatorSpring);
    if (isActive) {
      bloomScale.value = withSequence(
        withSpring(1.12, { damping: 10, stiffness: 220 }),
        withSpring(1, tendTabBar.indicatorSpring),
      );
    }
  }, [activeProgress, bloomScale, isActive]);

  const bloomStyle = useAnimatedStyle(() => ({
    opacity: interpolate(activeProgress.value, [0, 1], [0, 1]),
    transform: [{ scale: bloomScale.value }],
  }));

  const iconStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: interpolate(activeProgress.value, [0, 1], [0.92, 1.06]) },
      { translateY: interpolate(activeProgress.value, [0, 1], [2, 0]) },
    ],
  }));

  const labelStyle = useAnimatedStyle(() => ({
    opacity: interpolate(activeProgress.value, [0, 1], [0.55, 1]),
    transform: [{ translateY: interpolate(activeProgress.value, [0, 1], [4, 0]) }],
  }));

  const pressStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pressScale.value }],
  }));

  const iconName = isActive ? TAB_ICONS[tabId].active : TAB_ICONS[tabId].inactive;
  const iconColor = isActive ? tendColors.brand.primary : tendColors.text.muted;
  const labelColor = isActive ? tendColors.brand.primary : tendColors.text.muted;

  const handlePressIn = useCallback((): void => {
    pressScale.value = withSpring(0.9, { damping: 15, stiffness: 400 });
  }, [pressScale]);

  const handlePressOut = useCallback((): void => {
    pressScale.value = withSpring(1, tendTabBar.indicatorSpring);
  }, [pressScale]);

  const handlePress = useCallback((): void => {
    void Haptics.impactAsync(
      isActive ? Haptics.ImpactFeedbackStyle.Light : Haptics.ImpactFeedbackStyle.Medium,
    );
    onPress();
  }, [isActive, onPress]);

  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected: isActive }}
      accessibilityLabel={label}
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[styles.tabItem, { width: itemWidth }]}
    >
      <Animated.View style={[styles.tabItemInner, pressStyle]}>
        <View style={styles.iconStack}>
          <Animated.View style={[styles.iconBloom, bloomStyle]} />
          <Animated.View style={iconStyle}>
            <Ionicons name={iconName} size={isActive ? 21 : 19} color={iconColor} />
          </Animated.View>
        </View>
        <Animated.Text
          style={[
            styles.tabLabel,
            isActive ? styles.tabLabelActive : styles.tabLabelInactive,
            { color: labelColor },
            labelStyle,
          ]}
        >
          {label}
        </Animated.Text>
      </Animated.View>
    </Pressable>
  );
}

/**
 * Premium 5-tab floating bar — Figma `TabBar/Floating5` (369×72, glow pill, icon bloom).
 */
export function TendFloatingTabBar({
  state,
  navigation,
}: BottomTabBarProps): React.ReactElement {
  const insets = useSafeAreaInsets();
  const activeTab = resolveActiveTab(state.routes[state.index]?.name ?? 'home');
  const activeIndex = TAB_ORDER.indexOf(activeTab);
  const itemWidth = tendTabBar.itemWidth;
  const indicatorX = useSharedValue(activeIndex * itemWidth);

  useEffect(() => {
    indicatorX.value = withSpring(activeIndex * itemWidth, {
      ...tendTabBar.indicatorSpring,
      damping: 16,
      stiffness: 200,
    });
  }, [activeIndex, indicatorX, itemWidth]);

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: indicatorX.value }],
  }));

  const bottom = Math.max(insets.bottom, tendTabBar.bottomInset);

  return (
    <View pointerEvents="box-none" style={[styles.wrapper, { paddingBottom: bottom }]}>
      <View style={styles.barOuter}>
        <View style={styles.barHighlight} />
        <View style={styles.bar}>
          <Animated.View style={[styles.glowPill, { width: itemWidth - 4 }, indicatorStyle]} />
          {tendTabs.map((tab, index) => {
            const isActive = state.index === index;
            return (
              <TabItem
                key={tab.id}
                tabId={tab.id}
                label={tab.label}
                isActive={isActive}
                itemWidth={itemWidth}
                onPress={() => {
                  const event = navigation.emit({
                    type: 'tabPress',
                    target: state.routes[index]?.key,
                    canPreventDefault: true,
                  });
                  if (!isActive && !event.defaultPrevented) {
                    navigation.navigate(state.routes[index]?.name ?? tab.id);
                  }
                }}
              />
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    paddingHorizontal: tendTabBar.horizontalInset,
  },
  barOuter: {
    width: tendTabBar.width,
    height: tendTabBar.height,
    borderRadius: tendTabBar.height / 2,
    shadowColor: tendColors.brand.primary,
    shadowOffset: { width: 0, height: tendTabBar.shadowOffsetY },
    shadowOpacity: tendTabBar.shadowOpacity,
    shadowRadius: tendTabBar.shadowRadius,
    elevation: 12,
  },
  barHighlight: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: tendTabBar.height / 2,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.9)',
    top: 1,
  },
  bar: {
    flex: 1,
    borderRadius: tendTabBar.height / 2,
    backgroundColor: tendColors.surface.base,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: tendColors.border.subtle,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: tendTabBar.paddingHorizontal,
    overflow: 'hidden',
  },
  glowPill: {
    position: 'absolute',
    left: tendTabBar.paddingHorizontal + 2,
    height: tendTabBar.indicatorHeight,
    borderRadius: tendTabBar.indicatorRadius,
    backgroundColor: tendColors.surface.indicator,
    borderWidth: 1,
    borderColor: 'rgba(155, 107, 122, 0.15)',
  },
  tabItem: {
    height: tendTabBar.indicatorHeight,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  tabItemInner: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  iconStack: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBloom: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 18,
    backgroundColor: 'rgba(155, 107, 122, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(155, 107, 122, 0.2)',
  },
  tabLabel: {
    fontSize: 10,
    letterSpacing: 0.2,
  },
  tabLabelActive: {
    fontFamily: tendFonts.semiBold,
  },
  tabLabelInactive: {
    fontFamily: tendFonts.medium,
  },
});
