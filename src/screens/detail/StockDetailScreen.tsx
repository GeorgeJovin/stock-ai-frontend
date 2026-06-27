import React, { useMemo } from 'react';
import { ScrollView, View, Text, StyleSheet, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StockHeader } from '@/components/detail/StockHeader';
import { StatisticCard } from '@/components/detail/StatisticCard';
import { AIAnalysisCard } from '@/components/detail/AIAnalysisCard';
import { Skeleton } from '@/components/ui/Skeleton';
import { Badge } from '@/components/ui/Badge';
import { useStockDetails } from '@/hooks/useStockDetails';
import { useAIAnalysis } from '@/hooks/useAIAnalysis';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/typography';
import { spacing, radius } from '@/theme/spacing';
import type { RootStackParamList } from '@/types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

const StockDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const { ticker, name } = route.params;
  const insets = useSafeAreaInsets();

  const { data: stock, isLoading, isError, refetch } = useStockDetails(ticker);
  const {
    streamingState,
    streamedText,
    analysis,
    error: analysisError,
    startAnalysis,
  } = useAIAnalysis(ticker);

  const loadingSkeleton = useMemo(() => {
    if (!isLoading) return null;
    return (
      <View style={styles.statsSkeletonContainer}>
        <Skeleton width={120} height={16} style={{ marginBottom: spacing.lg }} />
        <View style={styles.statsSkeletonGrid}>
          {Array.from({ length: 4 }).map((_, i) => (
            <View key={i} style={styles.statsSkeletonItem}>
              <Skeleton width={32} height={32} borderRadius={radius.sm} />
              <Skeleton width={70} height={12} style={{ marginTop: spacing.md }} />
              <Skeleton width={90} height={16} style={{ marginTop: spacing.xs }} />
            </View>
          ))}
        </View>
      </View>
    );
  }, [isLoading]);

  if (isError) {
    return (
      <View style={[styles.container, styles.centerContent, { paddingBottom: insets.bottom }]}>
        <StatusBar barStyle="light-content" />
        <Ionicons
          name="warning-outline"
          size={48}
          color={colors.warning}
          style={styles.errorIcon}
        />
        <Text style={styles.errorTitle}>Failed to load {name}</Text>
        <Text style={styles.errorSubtitle}>Check your connection and try again</Text>
        <Text style={styles.retryButton} onPress={() => refetch()}>
          Tap to retry
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      <StockHeader name={stock ? stock.name : name} onBack={() => navigation.goBack()} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingBottom: insets.bottom + spacing['3xl'],
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {isLoading || !stock ? (
          <View style={styles.content}>
            <View style={{ flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md }}>
              <Skeleton width={70} height={20} style={{ borderRadius: 4 }} />
              <Skeleton width={40} height={20} style={{ borderRadius: 4 }} />
            </View>
            <View style={{ marginBottom: spacing.xl }}>
              <Skeleton width={160} height={36} style={{ marginBottom: spacing.sm }} />
              <View
                style={{
                  flexDirection: 'row',
                  gap: spacing.md,
                  alignItems: 'center',
                  marginTop: spacing.xs,
                }}
              >
                <Skeleton width={65} height={18} />
                <Skeleton width={85} height={24} style={{ borderRadius: radius.sm }} />
              </View>
            </View>

            {loadingSkeleton}
          </View>
        ) : (
          <View style={styles.content}>
            <View style={styles.tickerBadge}>
              <Text style={styles.tickerText}>{stock.ticker.replace('.NS', '')}</Text>
              <Text style={styles.exchangeText}>NSE</Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={styles.price}>
                ₹
                {stock.price.toLocaleString('en-IN', {
                  maximumFractionDigits: 2,
                  minimumFractionDigits: 2,
                })}
              </Text>
              <View style={styles.changeRow}>
                <Text
                  style={[
                    styles.changeAbsolute,
                    { color: stock.change >= 0 ? colors.success : colors.danger },
                  ]}
                >
                  {`${stock.change >= 0 ? '+' : ''}${stock.change.toFixed(2)}`}
                </Text>
                <Badge value={stock.changePercent} size="lg" />
              </View>
            </View>

            <StatisticCard stock={stock} />
            <AIAnalysisCard
              streamingState={streamingState}
              streamedText={streamedText}
              analysis={analysis}
              onAnalyze={startAnalysis}
              error={analysisError}
            />
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: spacing.lg,
  },
  content: {
    paddingHorizontal: spacing.xl,
  },
  centerContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsSkeletonContainer: {
    marginBottom: spacing.xl,
  },
  statsSkeletonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  statsSkeletonItem: {
    flexGrow: 1,
    flexShrink: 0,
    flexBasis: '45%',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.surfaceBorder,
    padding: spacing.lg,
  },
  errorIcon: {
    fontSize: 48,
    marginBottom: spacing.lg,
  },
  errorTitle: {
    fontSize: 18,
    fontFamily: fonts.semiBold,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  errorSubtitle: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  retryButton: {
    fontSize: 14,
    fontFamily: fonts.semiBold,
    color: colors.accent,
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
  priceRow: {
    gap: spacing.sm,
    marginBottom: spacing.xl,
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

export { StockDetailScreen };
