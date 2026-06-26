import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Badge } from '@/components/ui/Badge';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/typography';
import { spacing, radius } from '@/theme/spacing';
import type { StockDetail } from '@/types/stock';

interface StockHeaderProps {
  stock: StockDetail;
  onBack?: () => void;
}

const StockHeader: React.FC<StockHeaderProps> = React.memo(({ stock, onBack }) => {
  const formattedPrice = stock.price.toLocaleString('en-IN', {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  });

  const formattedChange = `${stock.change >= 0 ? '+' : ''}${stock.change.toFixed(2)}`;

  return (
    <View style={styles.container}>
      {}
      <View style={styles.headerRow}>
        {onBack && (
          <TouchableOpacity style={styles.backButton} onPress={onBack} activeOpacity={0.7}>
            <Ionicons name="chevron-back" size={22} color={colors.textPrimary} />
          </TouchableOpacity>
        )}
        <Text style={styles.name} numberOfLines={2}>
          {stock.name}
        </Text>
      </View>

      {}
      <View style={styles.tickerBadge}>
        <Text style={styles.tickerText}>{stock.ticker.replace('.NS', '')}</Text>
        <Text style={styles.exchangeText}>NSE</Text>
      </View>

      {}
      <View style={styles.priceRow}>
        <Text style={styles.price}>₹{formattedPrice}</Text>
        <View style={styles.changeRow}>
          <Text
            style={[
              styles.changeAbsolute,
              { color: stock.change >= 0 ? colors.success : colors.danger },
            ]}
          >
            {formattedChange}
          </Text>
          <Badge value={stock.changePercent} size="lg" />
        </View>
      </View>
    </View>
  );
});

StockHeader.displayName = 'StockHeader';

const styles = StyleSheet.create({
  container: {
    paddingBottom: spacing.xl,
  },
  tickerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  tickerText: {
    fontSize: 13,
    fontFamily: fonts.semiBold,
    color: colors.accent,
    backgroundColor: colors.accentGlow,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.sm,
    overflow: 'hidden',
  },
  exchangeText: {
    fontSize: 11,
    fontFamily: fonts.medium,
    color: colors.textTertiary,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.sm,
    overflow: 'hidden',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.surfaceBorder,
  },
  name: {
    fontSize: 26,
    fontFamily: fonts.bold,
    color: colors.textPrimary,
    flex: 1,
  },
  priceRow: {
    gap: spacing.sm,
  },
  price: {
    fontSize: 36,
    fontFamily: fonts.bold,
    color: colors.textPrimary,
    letterSpacing: -1,
  },
  changeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginTop: spacing.xs,
  },
  changeAbsolute: {
    fontSize: 15,
    fontFamily: fonts.semiBold,
  },
});

export { StockHeader };
