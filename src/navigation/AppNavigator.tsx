import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { RootStack } from './RootStack';
import { colors } from '@/theme/colors';

const NavigationTheme = {
  ...DefaultTheme,
  dark: true,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.accent,
    background: colors.background,
    card: colors.background,
    text: colors.textPrimary,
    border: colors.surfaceBorder,
    notification: colors.accent,
  },
};

export function AppNavigator(): React.JSX.Element {
  return (
    <NavigationContainer theme={NavigationTheme}>
      <RootStack />
    </NavigationContainer>
  );
}
