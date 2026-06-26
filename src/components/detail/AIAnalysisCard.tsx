import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { AnalyzeButton } from './AnalyzeButton';
import { AnalysisSection } from './AnalysisSection';
import { Skeleton } from '@/components/ui/Skeleton';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/typography';
import { spacing, radius } from '@/theme/spacing';
import type { Analysis, StreamingState } from '@/types/analysis';

interface AIAnalysisCardProps {
  streamingState: StreamingState;
  streamedText: string;
  analysis: Analysis | null;
  onAnalyze: () => void;
  error: string | null;
}

const AIAnalysisCard: React.FC<AIAnalysisCardProps> = React.memo(
  ({ streamingState, streamedText, analysis, onAnalyze, error }) => {
    const parseStreamedSections = (text: string) => {
      try {
        const parsed = JSON.parse(text);
        return {
          bullCase: parsed.bull_case ?? '',
          bearCase: parsed.bear_case ?? '',
          verdict: parsed.verdict ?? '',
        };
      } catch {
        const bullMatch = text.match(/"bull_case"\s*:\s*"((?:[^"\\]|\\.)*)(")?\s*/s);
        const bearMatch = text.match(/"bear_case"\s*:\s*"((?:[^"\\]|\\.)*)(")?\s*/s);
        const verdictMatch = text.match(/"verdict"\s*:\s*"((?:[^"\\]|\\.)*)(")?\s*/s);

        return {
          bullCase: bullMatch?.[1]?.replace(/\\n/g, '\n').replace(/\\"/g, '"') ?? '',
          bearCase: bearMatch?.[1]?.replace(/\\n/g, '\n').replace(/\\"/g, '"') ?? '',
          verdict: verdictMatch?.[1]?.replace(/\\n/g, '\n').replace(/\\"/g, '"') ?? '',
        };
      }
    };

    const sections = analysis
      ? { bullCase: analysis.bullCase, bearCase: analysis.bearCase, verdict: analysis.verdict }
      : parseStreamedSections(streamedText);

    const isStreaming = streamingState === 'streaming';
    const isConnecting = isStreaming && !streamedText;
    const showContent = streamingState === 'streaming' || streamingState === 'complete' || analysis;

    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Ionicons name="sparkles" size={20} color={colors.accent} />
          <Text style={styles.headerTitle}>AI Analysis</Text>
          {analysis?.isCached && (
            <View style={styles.cachedBadge}>
              <Ionicons name="checkmark-circle" size={12} color={colors.success} />
              <Text style={styles.cachedText}>Cached</Text>
            </View>
          )}
        </View>

        {showContent ? (
          isConnecting ? (
            <Animated.View entering={FadeInDown.duration(400).springify()}>
              <View style={styles.skeletonBox}>
                <Skeleton width={30} height={30} borderRadius={radius.sm} />
                <Skeleton
                  width={100}
                  height={16}
                  borderRadius={4}
                  style={{ marginLeft: spacing.md }}
                />
                <View style={{ flex: 1 }} />
                <Skeleton width={18} height={18} borderRadius={9} />
              </View>
              <View style={styles.skeletonBox}>
                <Skeleton width={30} height={30} borderRadius={radius.sm} />
                <Skeleton
                  width={90}
                  height={16}
                  borderRadius={4}
                  style={{ marginLeft: spacing.md }}
                />
                <View style={{ flex: 1 }} />
                <Skeleton width={18} height={18} borderRadius={9} />
              </View>
              <View style={styles.skeletonBox}>
                <Skeleton width={30} height={30} borderRadius={radius.sm} />
                <Skeleton
                  width={80}
                  height={16}
                  borderRadius={4}
                  style={{ marginLeft: spacing.md }}
                />
                <View style={{ flex: 1 }} />
                <Skeleton width={18} height={18} borderRadius={9} />
              </View>
            </Animated.View>
          ) : (
            <Animated.View entering={FadeInDown.duration(400).springify()}>
              <AnalysisSection
                title="Bull Case"
                content={sections.bullCase}
                icon="trending-up"
                iconColor={colors.success}
                isStreaming={isStreaming && !sections.bearCase}
                defaultExpanded={true}
              />
              <AnalysisSection
                title="Bear Case"
                content={sections.bearCase}
                icon="trending-down"
                iconColor={colors.danger}
                isStreaming={isStreaming && !!sections.bearCase && !sections.verdict}
              />
              <AnalysisSection
                title="Verdict"
                content={sections.verdict}
                icon="ribbon"
                iconColor={colors.accent}
                isStreaming={isStreaming && !!sections.verdict}
              />
            </Animated.View>
          )
        ) : streamingState === 'error' ? (
          <View style={styles.errorContainer}>
            <Ionicons name="alert-circle" size={32} color={colors.danger} />
            <Text style={styles.errorText}>{error ?? 'Analysis failed'}</Text>
            <AnalyzeButton onPress={onAnalyze} isLoading={false} />
          </View>
        ) : (
          <View style={styles.buttonContainer}>
            <Text style={styles.description}>
              Get AI-powered analysis including bull case, bear case, and investment verdict.
            </Text>
            <AnalyzeButton onPress={onAnalyze} isLoading={isStreaming} />
          </View>
        )}
      </View>
    );
  },
);

AIAnalysisCard.displayName = 'AIAnalysisCard';

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.surfaceBorder,
    padding: spacing.xl,
    marginTop: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: fonts.semiBold,
    color: colors.textPrimary,
    flex: 1,
  },
  cachedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.successLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.full,
  },
  cachedText: {
    fontSize: 11,
    fontFamily: fonts.medium,
    color: colors.success,
  },
  buttonContainer: {
    alignItems: 'center',
    gap: spacing.lg,
  },
  description: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  errorContainer: {
    alignItems: 'center',
    gap: spacing.lg,
    paddingVertical: spacing.xl,
  },
  errorText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.danger,
    textAlign: 'center',
  },
  skeletonBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceLight,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.surfaceBorder,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    height: 62,
  },
});

export { AIAnalysisCard };
