import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { COLORS, SIZES, FONTS, SHADOWS } from '../constants/theme';
import { STICKERS } from '../constants/drawings';

export default function StickerPanel({ onSelect }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Elige un sticker:</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {STICKERS.map((sticker) => (
          <TouchableOpacity key={sticker.id} style={styles.stickerButton} onPress={() => onSelect(sticker.emoji)} activeOpacity={0.7}>
            <Text style={styles.stickerEmoji}>{sticker.emoji}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingVertical: 12, backgroundColor: COLORS.white, borderTopLeftRadius: 24, borderTopRightRadius: 24, ...SHADOWS.medium },
  label: { ...FONTS.caption, color: COLORS.textLight, paddingHorizontal: SIZES.padding, marginBottom: 8 },
  scrollContent: { paddingHorizontal: SIZES.padding, gap: 8 },
  stickerButton: { width: 60, height: 60, borderRadius: 16, backgroundColor: COLORS.background, alignItems: 'center', justifyContent: 'center', ...SHADOWS.small },
  stickerEmoji: { fontSize: 32 },
});
