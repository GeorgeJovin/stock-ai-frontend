import React, { useState, useEffect, useRef } from 'react';
import { View, TextInput, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { colors } from '@/theme/colors';
import { fonts } from '@/theme/typography';
import { spacing, radius } from '@/theme/spacing';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

const SearchBar: React.FC<SearchBarProps> = React.memo(
  ({ value, onChangeText, placeholder = 'Search stocks...' }) => {
    const [localValue, setLocalValue] = useState(value);
    const onChangeTextRef = useRef(onChangeText);

    useEffect(() => {
      onChangeTextRef.current = onChangeText;
    }, [onChangeText]);

    useEffect(() => {
      setLocalValue(value);
    }, [value]);

    useEffect(() => {
      if (localValue === value) return;

      const handler = setTimeout(() => {
        onChangeTextRef.current(localValue);
      }, 300);

      return () => clearTimeout(handler);
    }, [localValue, value]);

    const handleClear = () => {
      setLocalValue('');
      onChangeText('');
    };

    return (
      <View style={styles.container}>
        <Ionicons
          name="search-outline"
          size={20}
          color={colors.textTertiary}
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.input}
          value={localValue}
          onChangeText={setLocalValue}
          placeholder={placeholder}
          placeholderTextColor={colors.textTertiary}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
          selectionColor={colors.accent}
          cursorColor={colors.accent}
        />
        {localValue.length > 0 && (
          <Animated.View entering={FadeIn.duration(150)} exiting={FadeOut.duration(100)}>
            <Pressable onPress={handleClear} hitSlop={8} style={styles.clearButton}>
              <Ionicons name="close-circle" size={18} color={colors.textTertiary} />
            </Pressable>
          </Animated.View>
        )}
      </View>
    );
  },
);

SearchBar.displayName = 'SearchBar';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.surfaceBorder,
    paddingHorizontal: spacing.lg,
    height: 52,
  },
  searchIcon: {
    marginRight: spacing.md,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.textPrimary,
    height: '100%',
  },
  clearButton: {
    marginLeft: spacing.sm,
    padding: spacing.xs,
  },
});

export { SearchBar };
