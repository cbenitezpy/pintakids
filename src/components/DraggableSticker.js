import React from 'react';
import { Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue, useAnimatedStyle, useAnimatedGestureHandler, withSpring, runOnJS,
} from 'react-native-reanimated';
import { PanGestureHandler, LongPressGestureHandler, State } from 'react-native-gesture-handler';
import { SIZES } from '../constants/theme';

export default function DraggableSticker({ sticker, onMove, onRemove }) {
  const translateX = useSharedValue(sticker.x);
  const translateY = useSharedValue(sticker.y);
  const scale = useSharedValue(1);
  const gestureHandler = useAnimatedGestureHandler({
    onStart: (_, ctx) => { ctx.startX = translateX.value; ctx.startY = translateY.value; scale.value = withSpring(1.2); },
    onActive: (event, ctx) => { translateX.value = ctx.startX + event.translationX; translateY.value = ctx.startY + event.translationY; },
    onEnd: () => { scale.value = withSpring(1); runOnJS(onMove)(sticker.id, translateX.value, translateY.value); },
  });
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }, { translateY: translateY.value }, { scale: scale.value }],
  }));
  const handleLongPress = ({ nativeEvent }) => {
    if (nativeEvent.state === State.ACTIVE) onRemove(sticker.id);
  };
  return (
    <LongPressGestureHandler onHandlerStateChange={handleLongPress} minDurationMs={500}>
      <Animated.View>
        <PanGestureHandler onGestureEvent={gestureHandler}>
          <Animated.View style={[styles.container, animatedStyle]}>
            <Text style={styles.emoji}>{sticker.emoji}</Text>
          </Animated.View>
        </PanGestureHandler>
      </Animated.View>
    </LongPressGestureHandler>
  );
}

const styles = StyleSheet.create({
  container: { position: 'absolute', width: SIZES.stickerSize, height: SIZES.stickerSize, alignItems: 'center', justifyContent: 'center', zIndex: 100 },
  emoji: { fontSize: 48 },
});
