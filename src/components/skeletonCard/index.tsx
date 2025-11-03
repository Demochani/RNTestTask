import React, { useEffect, useRef } from 'react';
import { Animated, View, StyleSheet } from 'react-native';
import { CARD_HEIGHT } from '../alertsList/alertListItem';

type Props = {
  index?: number; // used for stagger
};

const PULSE_DURATION = 900;

export const SkeletonCard: React.FC<Props> = ({ index = 0 }) => {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(anim, {
          toValue: 1,
          duration: PULSE_DURATION,
          useNativeDriver: true,
        }),
        Animated.timing(anim, {
          toValue: 0,
          duration: PULSE_DURATION,
          useNativeDriver: true,
        }),
      ]),
    );

    const startTimeout = setTimeout(() => animation.start(), index * 120);

    return () => {
      clearTimeout(startTimeout);
      animation.stop();
    };
  }, [anim, index]);

  const backgroundInterpolate = anim.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgba(220,220,220,0.6)', 'rgba(198, 197, 197, 0.9)'],
  });

  const animatedStyle = {
    backgroundColor: backgroundInterpolate,
  };

  return (
    <Animated.View style={[styles.card, animatedStyle]}>
      <View style={[styles.lineShort]} />
      <View style={[styles.lineMedium]} />
      <View style={[styles.lineLong]} />
      <View style={[styles.smallLine]} />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    justifyContent: 'center',
    height: CARD_HEIGHT,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 10,
    backgroundColor: '#eee',
  },
  thumb: {
    width: 76,
    height: 76,
    borderRadius: 8,
    backgroundColor: '#ddd',
  },
  lineShort: {
    width: 120,
    height: 12,
    borderRadius: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 8,
  },
  lineMedium: {
    width: 180,
    height: 11,
    borderRadius: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 8,
  },
  lineLong: {
    width: 140,
    height: 11,
    borderRadius: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 8,
  },
  smallLine: {
    width: 60,
    height: 10,
    borderRadius: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
  },
});
