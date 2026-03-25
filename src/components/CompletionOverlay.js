import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
  withSequence,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { COLORS, FONTS, SHADOWS } from '../constants/theme';

const { width, height } = Dimensions.get('window');

const CONFETTI_EMOJIS = ['🎉', '⭐', '🌟', '✨', '🎊', '🌈', '💫', '🎨'];

function ConfettiPiece({ emoji, index }) {
  const translateY = useSharedValue(-100);
  const translateX = useSharedValue(0);
  const rotate = useSharedValue(0);
  const opacity = useSharedValue(0);

  useEffect(() => {
    const startX = Math.random() * width - width / 2;
    const endY = height + 100;
    const duration = 2000 + Math.random() * 1500;

    opacity.value = withDelay(index * 100, withTiming(1, { duration: 200 }));
    translateX.value = startX;
    translateY.value = withDelay(
      index * 100,
      withTiming(endY, { duration, easing: Easing.out(Easing.quad) })
    );
    rotate.value = withDelay(
      index * 100,
      withTiming(360 * (Math.random() > 0.5 ? 1 : -1), { duration })
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { rotate: `${rotate.value}deg` },
    ],
    opacity: opacity.value,
  }));

  return (
    <Animated.Text style={[styles.confetti, animatedStyle]}>
      {emoji}
    </Animated.Text>
  );
}

export default function CompletionOverlay({ onContinue, onGoHome }) {
  const overlayOpacity = useSharedValue(0);
  const cardScale = useSharedValue(0.5);
  const starRotation = useSharedValue(0);

  useEffect(() => {
    overlayOpacity.value = withTiming(1, { duration: 300 });
    cardScale.value = withSpring(1, { damping: 8, stiffness: 100 });
    starRotation.value = withSequence(
      withTiming(15, { duration: 200 }),
      withTiming(-15, { duration: 200 }),
      withTiming(0, { duration: 200 })
    );
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }, []);

  const overlayStyle = useAnimatedStyle(() => ({
    opacity: overlayOpacity.value,
  }));

  const cardStyle = useAnimatedStyle(() => ({
    transform: [{ scale: cardScale.value }],
  }));

  const starStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${starRotation.value}deg` }],
  }));

  return (
    <Animated.View style={[styles.overlay, overlayStyle]}>
      {/* Confetti */}
      {CONFETTI_EMOJIS.map((emoji, i) => (
        <ConfettiPiece key={i} emoji={emoji} index={i} />
      ))}
      {CONFETTI_EMOJIS.map((emoji, i) => (
        <ConfettiPiece key={`b-${i}`} emoji={emoji} index={i + 4} />
      ))}

      {/* Card de felicitación */}
      <Animated.View style={[styles.card, cardStyle]}>
        <Animated.Text style={[styles.bigStar, starStyle]}>🌟</Animated.Text>
        <Text style={styles.congratsTitle}>¡Increíble!</Text>
        <Text style={styles.congratsSubtitle}>
          ¡Tu dibujo quedó hermoso!
        </Text>

        <TouchableOpacity
          style={styles.continueButton}
          onPress={onContinue}
          activeOpacity={0.8}
        >
          <Text style={styles.continueText}>Seguir decorando</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.homeButton}
          onPress={onGoHome}
          activeOpacity={0.8}
        >
          <Text style={styles.homeText}>Elegir otro dibujo</Text>
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  confetti: {
    position: 'absolute',
    fontSize: 32,
    top: 0,
    left: width / 2,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 32,
    padding: 32,
    alignItems: 'center',
    width: width * 0.8,
    ...SHADOWS.medium,
  },
  bigStar: {
    fontSize: 80,
    marginBottom: 12,
  },
  congratsTitle: {
    ...FONTS.title,
    fontSize: 32,
    color: COLORS.primary,
    marginBottom: 8,
  },
  congratsSubtitle: {
    ...FONTS.body,
    color: COLORS.textLight,
    textAlign: 'center',
    marginBottom: 24,
  },
  continueButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 25,
    width: '100%',
    alignItems: 'center',
    marginBottom: 12,
    ...SHADOWS.small,
  },
  continueText: {
    ...FONTS.body,
    color: COLORS.white,
    fontSize: 18,
  },
  homeButton: {
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 25,
    width: '100%',
    alignItems: 'center',
  },
  homeText: {
    ...FONTS.body,
    color: COLORS.white,
    fontSize: 18,
  },
});
