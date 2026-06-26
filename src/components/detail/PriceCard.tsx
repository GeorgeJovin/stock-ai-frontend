import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Badge } from '@/components/ui/Badge';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/typography';
import { spacing, radius } from '@/theme/spacing';
import type { StockDetail } from '@/types/stock';

interface PriceCardProps {
  stock: StockDetail;
}

const PriceCard: React.FC<PriceCardProps> = React.memo(({ stock }) => {
  const formattedPrice = stock.price.toLocaleString('en-IN', {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  });

  const formattedChange = `${stock.change >= 0 ? '+' : ''}${stock.change.toFixed(2)}`;

  return (
    <View style={styles.container}>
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
        <Badge value={stock.changePercent} size="md" />
      </View>
    </View>
  );
});

PriceCard.displayName = 'PriceCard';

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.surfaceBorder,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  price: {
    fontSize: 32,
    fontFamily: fonts.bold,
    color: colors.textPrimary,
    letterSpacing: -1,
  },
  changeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  changeAbsolute: {
    fontSize: 15,
    fontFamily: fonts.semiBold,
  },
});

export { PriceCard };
