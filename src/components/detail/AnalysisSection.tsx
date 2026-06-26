import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StreamingText } from './StreamingText';
import { Skeleton } from '@/components/ui/Skeleton';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/typography';
import { spacing, radius } from '@/theme/spacing';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface AnalysisSectionProps {
  title: string;
  content: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  isStreaming: boolean;
  defaultExpanded?: boolean;
}

const AnalysisSection: React.FC<AnalysisSectionProps> = React.memo(
  ({ title, content, icon, iconColor, isStreaming, defaultExpanded = false }) => {
    const [userExpanded, setUserExpanded] = useState<boolean | null>(null);

    const isExpanded = userExpanded ?? (defaultExpanded || isStreaming);

    const toggleExpand = () => {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      setUserExpanded(!isExpanded);
    };

    if (!content && !isStreaming) return null;

    return (
      <View style={styles.container}>
        {}
        <TouchableOpacity style={styles.header} onPress={toggleExpand} activeOpacity={0.7}>
          <View style={[styles.iconContainer, { backgroundColor: `${iconColor}15` }]}>
            <Ionicons name={icon} size={16} color={iconColor} />
          </View>
          <Text style={styles.title}>{title}</Text>
          <Ionicons
            name={isExpanded ? 'chevron-up' : 'chevron-down'}
            size={18}
            color={colors.textSecondary}
            style={styles.chevron}
          />
        </TouchableOpacity>

        {}
        {isExpanded && (
          <View style={styles.content}>
            {!content ? (
              <View style={{ gap: spacing.md, paddingVertical: spacing.xs }}>
                <Skeleton width="90%" height={14} style={{ borderRadius: radius.sm }} />
                <Skeleton width="95%" height={14} style={{ borderRadius: radius.sm }} />
                <Skeleton width="60%" height={14} style={{ borderRadius: radius.sm }} />
              </View>
            ) : (
              <StreamingText text={content} isStreaming={isStreaming} />
            )}
          </View>
        )}
      </View>
    );
  },
);

AnalysisSection.displayName = 'AnalysisSection';

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surfaceLight,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.surfaceBorder,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconContainer: {
    width: 30,
    height: 30,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    fontFamily: fonts.semiBold,
    color: colors.textPrimary,
    flex: 1,
  },
  chevron: {
    marginLeft: spacing.sm,
  },
  content: {
    marginTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.04)',
    paddingTop: spacing.md,
  },
});

export { AnalysisSection };
