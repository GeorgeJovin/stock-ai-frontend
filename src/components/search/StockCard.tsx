import React, { useCallback } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/typography';
import { spacing } from '@/theme/spacing';
import type { StockQuote } from '@/types/stock';

interface StockCardProps {
  stock: StockQuote;
  onPress: (stock: StockQuote) => void;
}

const StockCard: React.FC<StockCardProps> = React.memo(
  ({ stock, onPress }) => {
    const handlePress = useCallback(() => {
      onPress(stock);
    }, [stock, onPress]);

    const formattedPrice = stock.price.toLocaleString('en-IN', {
      maximumFractionDigits: 2,
      minimumFractionDigits: 2,
    });

    return (
      <Card onPress={handlePress} style={styles.card}>
        <View style={styles.row}>
          {}
          <View style={styles.info}>
            <Text style={styles.name} numberOfLines={1}>
              {stock.name}
            </Text>
            <Text style={styles.ticker}>{stock.ticker.replace('.NS', '')}</Text>
          </View>

          {}
          <View style={styles.priceContainer}>
            <Text style={styles.price}>₹{formattedPrice}</Text>
            <Badge value={stock.changePercent} size="sm" />
          </View>
        </View>
      </Card>
    );
  },

  (prev, next) =>
    prev.stock.ticker === next.stock.ticker &&
    prev.stock.price === next.stock.price &&
    prev.stock.changePercent === next.stock.changePercent,
);

StockCard.displayName = 'StockCard';

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  info: {
    flex: 1,
    marginRight: spacing.lg,
  },
  name: {
    fontSize: 16,
    fontFamily: fonts.semiBold,
    color: colors.textPrimary,
    marginBottom: 2,
  },
  ticker: {
    fontSize: 13,
    fontFamily: fonts.medium,
    color: colors.textTertiary,
  },
  priceContainer: {
    alignItems: 'flex-end',
    gap: 4,
  },
  price: {
    fontSize: 17,
    fontFamily: fonts.bold,
    color: colors.textPrimary,
  },
});

export { StockCard };
