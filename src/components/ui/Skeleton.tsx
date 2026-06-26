import React, { useEffect } from 'react';
import { StyleSheet, type ViewStyle, type DimensionValue, type StyleProp } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { colors } from '@/theme/colors';
import { radius } from '@/theme/spacing';

interface SkeletonProps {
  width: DimensionValue;
  height: DimensionValue;
  borderRadius?: number;
  style?: StyleProp<ViewStyle>;
}

const Skeleton: React.FC<SkeletonProps> = React.memo(
  ({ width, height, borderRadius = radius.md, style }) => {
    const opacity = useSharedValue(0.3);

    useEffect(() => {
      opacity.value = withRepeat(
        withTiming(1, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
        -1,
        true,
      );
    }, [opacity]);

    const animatedStyle = useAnimatedStyle(() => ({
      opacity: opacity.value,
    }));

    return (
      <Animated.View
        style={[
          styles.skeleton,
          {
            width,
            height,
            borderRadius,
          },
          animatedStyle,
          style,
        ]}
      />
    );
  },
);

Skeleton.displayName = 'Skeleton';

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: colors.skeletonBase,
  },
});

export { Skeleton };
