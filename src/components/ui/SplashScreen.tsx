import React, { useEffect } from 'react';
import { StyleSheet, View, Dimensions, Image, ActivityIndicator } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import { colors } from '@/theme/colors';
import splashIcon from '../../../assets/splash-icon.png';

const { width } = Dimensions.get('window');
const LOGO_SIZE = width * 0.45;

interface SplashScreenProps {
  onAnimationComplete: () => void;
}

export function SplashScreen({ onAnimationComplete }: SplashScreenProps): React.JSX.Element {
  const opacity = useSharedValue(1);

  useEffect(() => {
    const timer = setTimeout(() => {
      opacity.value = withTiming(0, { duration: 500 }, (finished) => {
        if (finished) {
          runOnJS(onAnimationComplete)();
        }
      });
    }, 2000);

    return () => clearTimeout(timer);
  }, [opacity, onAnimationComplete]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      {/* Centered Logo */}
      <View style={styles.logoContainer}>
        <Image
          source={splashIcon}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* Simple Spinner */}
      <ActivityIndicator size="large" color={colors.accent} style={styles.spinner} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
  },
  logoContainer: {
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  spinner: {
    position: 'absolute',
    bottom: 80,
  },
});
