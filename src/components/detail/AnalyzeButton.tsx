import React from 'react';
import { Text, StyleSheet, ActivityIndicator, Pressable } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/typography';
import { spacing, radius } from '@/theme/spacing';

interface AnalyzeButtonProps {
  onPress: () => void;
  isLoading: boolean;
  disabled?: boolean;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const AnalyzeButton: React.FC<AnalyzeButtonProps> = React.memo(
  ({ onPress, isLoading, disabled }) => {
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ scale: scale.value }],
    }));

    const handlePressIn = () => {
      if (!disabled && !isLoading) {
        scale.value = withTiming(0.96, { duration: 100 });
      }
    };

    const handlePressOut = () => {
      scale.value = withTiming(1, { duration: 150 });
    };

    return (
      <AnimatedPressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled || isLoading}
        style={[styles.button, (disabled || isLoading) && styles.disabled, animatedStyle]}
      >
        {isLoading ? (
          <ActivityIndicator size="small" color={colors.white} />
        ) : (
          <Ionicons name="sparkles" size={18} color={colors.white} />
        )}
        <Text style={styles.text}>{isLoading ? 'Analyzing...' : 'Analyze with AI'}</Text>
      </AnimatedPressable>
    );
  },
);

AnalyzeButton.displayName = 'AnalyzeButton';

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.accent,
    borderRadius: radius.lg,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing['2xl'],
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  disabled: {
    opacity: 0.6,
    shadowOpacity: 0,
  },
  text: {
    fontSize: 16,
    fontFamily: fonts.semiBold,
    color: colors.white,
  },
});

export { AnalyzeButton };
