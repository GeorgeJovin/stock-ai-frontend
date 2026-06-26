import React, { useEffect } from 'react';
import { Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
  FadeIn,
} from 'react-native-reanimated';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/typography';

interface StreamingTextProps {
  text: string;
  isStreaming: boolean;
}

const StreamingText: React.FC<StreamingTextProps> = React.memo(({ text, isStreaming }) => {
  const cursorOpacity = useSharedValue(1);

  useEffect(() => {
    if (isStreaming) {
      cursorOpacity.value = withRepeat(
        withTiming(0, { duration: 530, easing: Easing.inOut(Easing.ease) }),
        -1,
        true,
      );
    } else {
      cursorOpacity.value = 0;
    }
  }, [isStreaming, cursorOpacity]);

  const cursorStyle = useAnimatedStyle(() => ({
    opacity: cursorOpacity.value,
  }));

  const renderFormattedText = (rawText: string) => {
    if (!rawText) return null;

    const boldParts = rawText.split(/(\*\*[^*]+\*\*)/g);

    return boldParts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <Text key={`bold-${index}`} style={styles.boldText}>
            {part.slice(2, -2)}
          </Text>
        );
      }

      const metricRegex =
        /(₹\s*[\d,]+(?:\.\d+)?(?:\s*(?:Cr|Lakh|L))?|\b\d+(?:\.\d+)?\s*%|\b\d+(?:\.\d+)?\s*x\b|\b\d+(?:\.\d+)?\s*bps\b)/gi;
      const subParts = part.split(metricRegex);

      return subParts.map((subPart, subIndex) => {
        const isMetric =
          /^(?:₹\s*[\d,]+(?:\.\d+)?(?:\s*(?:Cr|Lakh|L))?|\d+(?:\.\d+)?\s*%|\d+(?:\.\d+)?\s*x|\d+(?:\.\d+)?\s*bps)$/i.test(
            subPart.trim(),
          );
        return (
          <Text
            key={`sub-${index}-${subIndex}`}
            style={isMetric ? styles.highlightText : undefined}
          >
            {subPart}
          </Text>
        );
      });
    });
  };

  return (
    <Animated.View entering={FadeIn.duration(300)}>
      <Text style={styles.text}>
        {renderFormattedText(text)}
        {isStreaming && <Animated.Text style={[styles.cursor, cursorStyle]}>▌</Animated.Text>}
      </Text>
    </Animated.View>
  );
});

StreamingText.displayName = 'StreamingText';

const styles = StyleSheet.create({
  text: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  boldText: {
    fontFamily: fonts.bold,
    color: colors.textPrimary,
  },
  highlightText: {
    fontFamily: fonts.semiBold,
    color: colors.accentLight,
  },
  cursor: {
    fontSize: 14,
    color: colors.accent,
    fontFamily: fonts.regular,
  },
});

export { StreamingText };
