import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { COLORS, SIZES, FONTS, SHADOWS } from '../constants/theme';
import { CATEGORIES, DRAWINGS } from '../constants/drawings';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - SIZES.padding * 3) / 2;

function DrawingThumbnail({ drawing }) {
  return (
    <Svg
      viewBox={drawing.viewBox}
      width={CARD_WIDTH - 32}
      height={CARD_WIDTH - 32}
    >
      {drawing.paths.map((path) => (
        <Path
          key={path.id}
          d={path.d}
          fill={path.defaultFill}
          stroke={path.stroke}
          strokeWidth={path.strokeWidth}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      ))}
    </Svg>
  );
}

export default function HomeScreen({ navigation }) {
  const [activeCategory, setActiveCategory] = useState(null);

  const filteredDrawings = activeCategory
    ? DRAWINGS.filter((d) => d.category === activeCategory)
    : DRAWINGS;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>🎨 PintaKids</Text>
        <Text style={styles.subtitle}>¡Elige un dibujo para colorear!</Text>
      </View>

      {/* Categorías */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesContainer}
      >
        <TouchableOpacity
          style={[
            styles.categoryChip,
            !activeCategory && styles.categoryChipActive,
          ]}
          onPress={() => setActiveCategory(null)}
          activeOpacity={0.7}
        >
          <Text
            style={[
              styles.categoryText,
              !activeCategory && styles.categoryTextActive,
            ]}
          >
            🎯 Todos
          </Text>
        </TouchableOpacity>
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={[
              styles.categoryChip,
              activeCategory === cat.id && styles.categoryChipActive,
            ]}
            onPress={() => setActiveCategory(cat.id)}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.categoryText,
                activeCategory === cat.id && styles.categoryTextActive,
              ]}
            >
              {cat.emoji} {cat.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Grid de dibujos */}
      <ScrollView
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
      >
        {filteredDrawings.map((drawing) => (
          <TouchableOpacity
            key={drawing.id}
            style={[styles.card, { backgroundColor: drawing.thumbnail }]}
            onPress={() => navigation.navigate('Coloring', { drawingId: drawing.id })}
            activeOpacity={0.8}
          >
            <View style={styles.cardImage}>
              <DrawingThumbnail drawing={drawing} />
            </View>
            <Text style={styles.cardTitle}>{drawing.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: SIZES.paddingLarge,
    paddingTop: SIZES.paddingLarge,
    paddingBottom: SIZES.padding,
  },
  title: {
    ...FONTS.title,
    fontSize: 34,
    color: COLORS.text,
  },
  subtitle: {
    ...FONTS.body,
    color: COLORS.textLight,
    marginTop: 4,
  },
  categoriesContainer: {
    paddingHorizontal: SIZES.padding,
    paddingBottom: SIZES.padding,
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    marginRight: 8,
    ...SHADOWS.small,
  },
  categoryChipActive: {
    backgroundColor: COLORS.primary,
  },
  categoryText: {
    ...FONTS.body,
    color: COLORS.text,
  },
  categoryTextActive: {
    color: COLORS.white,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SIZES.padding,
    paddingBottom: 100,
    gap: SIZES.padding,
  },
  card: {
    width: CARD_WIDTH,
    borderRadius: SIZES.cardRadius,
    padding: 16,
    alignItems: 'center',
    ...SHADOWS.medium,
  },
  cardImage: {
    width: CARD_WIDTH - 32,
    height: CARD_WIDTH - 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    ...FONTS.subtitle,
    color: COLORS.text,
    marginTop: 8,
  },
});
