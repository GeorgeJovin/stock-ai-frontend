import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/typography';
import { spacing, radius } from '@/theme/spacing';

interface BadgeProps {
  value: number;

  isPercent?: boolean;

  size?: 'sm' | 'md' | 'lg';
}

const Badge: React.FC<BadgeProps> = React.memo(({ value, isPercent = true, size = 'md' }) => {
  const isPositive = value >= 0;
  const bgColor = isPositive ? colors.successLight : colors.dangerLight;
  const textColor = isPositive ? colors.success : colors.danger;
  const icon = isPositive ? 'trending-up' : 'trending-down';

  const formattedValue = isPercent
    ? `${isPositive ? '+' : ''}${value.toFixed(2)}%`
    : `${isPositive ? '+' : ''}${value.toFixed(2)}`;

  const sizeStyles = {
    sm: { paddingHorizontal: spacing.sm, paddingVertical: 2, fontSize: 10, iconSize: 10 },
    md: { paddingHorizontal: spacing.md, paddingVertical: spacing.xs, fontSize: 12, iconSize: 12 },
    lg: { paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, fontSize: 14, iconSize: 14 },
  };

  const s = sizeStyles[size];

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: bgColor,
          paddingHorizontal: s.paddingHorizontal,
          paddingVertical: s.paddingVertical,
        },
      ]}
    >
      <Ionicons name={icon} size={s.iconSize} color={textColor} />
      <Text style={[styles.text, { color: textColor, fontSize: s.fontSize }]}>
        {formattedValue}
      </Text>
    </View>
  );
});

Badge.displayName = 'Badge';

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.full,
    gap: 4,
  },
  text: {
    fontFamily: fonts.semiBold,
  },
});

export { Badge };
