import React from 'react';
import { View, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import Animated, { useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

function ColorCircle({ color, isSelected, onPress }) {
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: withSpring(isSelected ? 1.25 : 1, { damping: 12 }) }],
  }));
  return (
    <AnimatedTouchable
      style={[styles.colorCircle, { backgroundColor: color }, isSelected && styles.colorCircleSelected, animatedStyle]}
      onPress={onPress}
      activeOpacity={0.8}
    />
  );
}

export default function ColorPalette({ selectedColor, onSelectColor }) {
  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {COLORS.palette.map((color) => (
          <ColorCircle key={color.id} color={color.hex} isSelected={selectedColor === color.hex} onPress={() => onSelectColor(color.hex)} />
        ))}
      </ScrollView>
    </View>
  );
}
