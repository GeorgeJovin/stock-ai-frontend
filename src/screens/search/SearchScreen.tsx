import React, { useCallback, useMemo } from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SearchBar } from '@/components/search/SearchBar';
import { StockCard } from '@/components/search/StockCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { useSearchStocks } from '@/hooks/useSearchStocks';
import { useSearchStore } from '@/store/search.store';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/typography';
import { spacing, radius } from '@/theme/spacing';
import type { RootStackParamList } from '@/types/navigation';
import type { StockQuote } from '@/types/stock';

type Props = NativeStackScreenProps<RootStackParamList, 'Search'>;

const SearchScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { searchQuery, setSearchQuery } = useSearchStore();
  const { data: stocks, isLoading, isError, refetch } = useSearchStocks(searchQuery);

  const handleStockPress = useCallback(
    (stock: StockQuote) => {
      navigation.navigate('Detail', {
        ticker: stock.ticker,
        name: stock.name,
      });
    },
    [navigation],
  );

  const renderItem = useCallback(
    ({ item }: { item: StockQuote }) => <StockCard stock={item} onPress={handleStockPress} />,
    [handleStockPress],
  );

  const keyExtractor = useCallback((item: StockQuote) => item.ticker, []);

  const skeletons = useMemo(() => {
    if (!isLoading) return null;
    return (
      <View style={styles.skeletonContainer}>
        {Array.from({ length: 6 }).map((_, i) => (
          <View key={i} style={styles.skeletonCard}>
            <View style={styles.skeletonRow}>
              <View style={styles.skeletonInfo}>
                <Skeleton width={140} height={18} />
                <Skeleton width={60} height={14} style={{ marginTop: 6 }} />
              </View>
              <View style={styles.skeletonPriceContainer}>
                <Skeleton width={80} height={18} />
                <Skeleton
                  width={60}
                  height={22}
                  borderRadius={radius.full}
                  style={{ marginTop: 4 }}
                />
              </View>
            </View>
          </View>
        ))}
      </View>
    );
  }, [isLoading]);

  const errorView = useMemo(() => {
    if (!isError) return null;
    return (
      <View style={styles.errorContainer}>
        <Ionicons
          name="warning-outline"
          size={48}
          color={colors.warning}
          style={styles.errorIcon}
        />
        <Text style={styles.errorTitle}>Failed to load stocks</Text>
        <Text style={styles.errorSubtitle}>Check your connection and try again</Text>
        <Text style={styles.retryButton} onPress={() => refetch()}>
          Tap to retry
        </Text>
      </View>
    );
  }, [isError, refetch]);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      <View style={styles.header}>
        <Text style={styles.title}>StockAI</Text>
        <Text style={styles.subtitle}>AI-powered stock analysis</Text>
      </View>

      <View style={styles.searchContainer}>
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search by name or ticker..."
        />
      </View>

      {isLoading ? (
        skeletons
      ) : isError ? (
        errorView
      ) : stocks && stocks.length === 0 && searchQuery ? (
        <EmptyState query={searchQuery} />
      ) : (
        <FlashList
          data={stocks ?? []}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
  },
  title: {
    fontSize: 28,
    fontFamily: fonts.bold,
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.textSecondary,
    marginTop: 2,
  },
  searchContainer: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
  },
  listContent: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing['3xl'],
  },
  skeletonContainer: {
    paddingHorizontal: spacing.xl,
  },
  skeletonCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.surfaceBorder,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  skeletonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  skeletonInfo: {
    flex: 1,
    marginRight: spacing.lg,
  },
  skeletonPriceContainer: {
    alignItems: 'flex-end',
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing['3xl'],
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
});

export { SearchScreen };
