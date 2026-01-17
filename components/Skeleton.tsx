import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useMemo, useRef } from 'react';
import { Animated, StyleSheet, useWindowDimensions, View, ViewStyle } from 'react-native';

import { useThemeColor } from '@/components/Themed';

type ShimmerBlockProps = {
  height: number;
  width?: number | string;
  borderRadius?: number;
  style?: ViewStyle;
};

export function ShimmerBlock({ height, width = '100%', borderRadius = 12, style }: ShimmerBlockProps) {
  const shimmer = useRef(new Animated.Value(0)).current;
  const { width: screenWidth } = useWindowDimensions();
  const baseColor = useThemeColor({}, 'skeletonAlt');
  const highlightColor = useThemeColor({}, 'skeleton');

  useEffect(() => {
    const animation = Animated.loop(
      Animated.timing(shimmer, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      })
    );
    animation.start();
    return () => animation.stop();
  }, [shimmer]);

  const blockWidth = typeof width === 'number' ? width : screenWidth - 32;
  const gradientWidth = Math.max(120, blockWidth * 0.6);
  const translateX = useMemo(
    () =>
      shimmer.interpolate({
        inputRange: [0, 1],
        outputRange: [-gradientWidth, blockWidth + gradientWidth],
      }),
    [blockWidth, gradientWidth, shimmer]
  );

  return (
    <View style={[styles.container, { height, width, borderRadius, backgroundColor: baseColor }, style]}>
      <Animated.View style={[styles.shimmer, { transform: [{ translateX }] }]}>
        <LinearGradient
          colors={[baseColor, highlightColor, baseColor]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{ width: gradientWidth, height: '100%' }}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  shimmer: {
    ...StyleSheet.absoluteFillObject,
  },
});
