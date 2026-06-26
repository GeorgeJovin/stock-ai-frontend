import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/typography';
import { spacing, radius } from '@/theme/spacing';
import type { StockDetail } from '@/types/stock';

interface StatisticCardProps {
  stock: StockDetail;
}

interface StatItemProps {
  label: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
}

const StatItem: React.FC<StatItemProps> = React.memo(({ label, value, icon, iconColor }) => (
  <View style={styles.statItem}>
    <View style={[styles.iconContainer, { backgroundColor: `${iconColor}15` }]}>
      <Ionicons name={icon} size={16} color={iconColor} />
    </View>
    <Text style={styles.statLabel}>{label}</Text>
    <Text style={styles.statValue}>{value}</Text>
  </View>
));

StatItem.displayName = 'StatItem';

const StatisticCard: React.FC<StatisticCardProps> = React.memo(({ stock }) => {
  const formatLargeNumber = (num: number): string => {
    if (num >= 1_00_00_00_00_000) return `₹${(num / 1_00_00_00_00_000).toFixed(2)}L Cr`;
    if (num >= 1_00_00_00_000) return `₹${(num / 1_00_00_00_000).toFixed(2)}K Cr`;
    if (num >= 10_000_000) return `₹${(num / 10_000_000).toFixed(2)} Cr`;
    if (num >= 100_000) return `₹${(num / 100_000).toFixed(2)} L`;
    return `₹${num.toLocaleString('en-IN')}`;
  };

  const formatPrice = (num: number): string =>
    `₹${num.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Key Statistics</Text>
      <View style={styles.grid}>
        <StatItem
          label="Market Cap"
          value={formatLargeNumber(stock.marketCap)}
          icon="business-outline"
          iconColor={colors.info}
        />
        <StatItem
          label="P/E Ratio"
          value={stock.peRatio?.toFixed(2) ?? 'N/A'}
          icon="analytics-outline"
          iconColor={colors.accent}
        />
        <StatItem
          label="52W High"
          value={formatPrice(stock.fiftyTwoWeekHigh)}
          icon="arrow-up-outline"
          iconColor={colors.success}
        />
        <StatItem
          label="52W Low"
          value={formatPrice(stock.fiftyTwoWeekLow)}
          icon="arrow-down-outline"
          iconColor={colors.danger}
        />
      </View>
    </View>
  );
});

StatisticCard.displayName = 'StatisticCard';

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: fonts.semiBold,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  statItem: {
    flexGrow: 1,
    flexShrink: 0,
    flexBasis: '45%',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.surfaceBorder,
    padding: spacing.lg,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  statLabel: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.textTertiary,
    marginBottom: spacing.xs,
  },
  statValue: {
    fontSize: 16,
    fontFamily: fonts.bold,
    color: colors.textPrimary,
  },
});

export { StatisticCard };
