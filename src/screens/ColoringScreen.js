import React, { useState, useCallback, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Dimensions,
  Alert,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { COLORS, SIZES, FONTS, SHADOWS } from '../constants/theme';
import { DRAWINGS } from '../constants/drawings';
import ColorPalette from '../components/ColorPalette';
import StickerPanel from '../components/StickerPanel';
import DraggableSticker from '../components/DraggableSticker';
import CompletionOverlay from '../components/CompletionOverlay';

const { width, height } = Dimensions.get('window');
const CANVAS_SIZE = width - 32;

export default function ColoringScreen({ route, navigation }) {
  const { drawingId } = route.params;
  const drawing = DRAWINGS.find((d) => d.id === drawingId);

  // Estado de colores aplicados a cada región
  const [regionColors, setRegionColors] = useState({});
  const [selectedColor, setSelectedColor] = useState(COLORS.palette[0].hex);
  const [tool, setTool] = useState('paint'); // 'paint' | 'stickers' | 'eraser'
  const [stickers, setStickers] = useState([]);
  const [showStickers, setShowStickers] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [history, setHistory] = useState([]);

  // Animación de escala al tocar
  const canvasScale = useSharedValue(1);
  const canvasAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: canvasScale.value }],
  }));

  // Verificar si el dibujo está completo
  const checkCompletion = useCallback(
    (colors) => {
      const colorableRegions = drawing.paths.filter(
        (p) => p.defaultFill !== '#333333' && p.id !== `${drawingId}-eye`
      );
      const coloredCount = colorableRegions.filter(
        (p) => colors[p.id] && colors[p.id] !== p.defaultFill
      ).length;
      if (coloredCount >= colorableRegions.length && colorableRegions.length > 0) {
        setIsComplete(true);
      }
    },
    [drawing, drawingId]
  );

  // Colorear una región
  const handleRegionPress = useCallback(
    (regionId) => {
      if (tool === 'eraser') {
        // Borrar: volver al color por defecto
        const region = drawing.paths.find((p) => p.id === regionId);
        setHistory((prev) => [...prev, { ...regionColors }]);
        setRegionColors((prev) => {
          const next = { ...prev };
          delete next[regionId];
          return next;
        });
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        return;
      }

      if (tool !== 'paint') return;

      // Guardar estado para undo
      setHistory((prev) => [...prev, { ...regionColors }]);

      const newColors = { ...regionColors, [regionId]: selectedColor };
      setRegionColors(newColors);

      // Feedback háptico
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

      // Mini animación de "splash"
      canvasScale.value = withSequence(
        withTiming(1.02, { duration: 80 }),
        withSpring(1, { damping: 15 })
      );

      // Verificar completitud
      checkCompletion(newColors);
    },
    [tool, selectedColor, regionColors, drawing, canvasScale, checkCompletion]
  );

  // Undo
  const handleUndo = useCallback(() => {
    if (history.length === 0) return;
    const previousState = history[history.length - 1];
    setRegionColors(previousState);
    setHistory((prev) => prev.slice(0, -1));
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }, [history]);

  // Limpiar todo
  const handleClear = useCallback(() => {
    Alert.alert(
      '¿Borrar todo?',
      '¿Quieres empezar de nuevo?',
      [
        { text: 'No', style: 'cancel' },
        {
          text: '¡Sí!',
          onPress: () => {
            setHistory((prev) => [...prev, { ...regionColors }]);
            setRegionColors({});
            setStickers([]);
            setIsComplete(false);
          },
        },
      ]
    );
  }, [regionColors]);

  // Agregar sticker
  const handleAddSticker = useCallback((stickerEmoji) => {
    const newSticker = {
      id: `sticker-${Date.now()}`,
      emoji: stickerEmoji,
      x: CANVAS_SIZE / 2 - SIZES.stickerSize / 2,
      y: CANVAS_SIZE / 2 - SIZES.stickerSize / 2,
    };
    setStickers((prev) => [...prev, newSticker]);
    setShowStickers(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }, []);

  // Actualizar posición de sticker
  const handleStickerMove = useCallback((stickerId, x, y) => {
    setStickers((prev) =>
      prev.map((s) => (s.id === stickerId ? { ...s, x, y } : s))
    );
  }, []);

  // Eliminar sticker
  const handleStickerRemove = useCallback((stickerId) => {
    setStickers((prev) => prev.filter((s) => s.id !== stickerId));
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
  }, []);

  if (!drawing) return null;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header con herramientas */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>

        <Text style={styles.title}>{drawing.name}</Text>

        <View style={styles.toolsRow}>
          <TouchableOpacity
            style={[styles.toolButton, tool === 'eraser' && styles.toolButtonActive]}
            onPress={() => setTool(tool === 'eraser' ? 'paint' : 'eraser')}
            activeOpacity={0.7}
          >
            <Text style={styles.toolEmoji}>🧽</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.toolButton}
            onPress={handleUndo}
            activeOpacity={0.7}
            disabled={history.length === 0}
          >
            <Text style={[styles.toolEmoji, history.length === 0 && { opacity: 0.3 }]}>
              ↩️
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.toolButton}
            onPress={handleClear}
            activeOpacity={0.7}
          >
            <Text style={styles.toolEmoji}>👑️</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Canvas de coloreado */}
      <View style={styles.canvasContainer}>
        <Animated.View style={[styles.canvas, canvasAnimatedStyle]}>
          <Svg
            viewBox={drawing.viewBox}
            width={CANVAS_SIZE}
            height={CANVAS_SIZE}
          >
            {drawing.paths.map((pathData) => (
              <Path
                key={pathData.id}
                d={pathData.d}
                fill={regionColors[pathData.id] || pathData.defaultFill}
                stroke={pathData.stroke}
                strokeWidth={pathData.strokeWidth}
                strokeLinejoin="round"
                strokeLinecap="round"
                onPress={() => handleRegionPress(pathData.id)}
              />
            ))}
          </Svg>

          {/* Stickers superpuestos */}
          {stickers.map((sticker) => (
            <DraggableSticker
              key={sticker.id}
              sticker={sticker}
              onMove={handleStickerMove}
              onRemove={handleStickerRemove}
            />
          ))}
        </Animated.View>
      </View>

      {/* Selector de herramienta: pintar o stickers */}
      <View style={styles.modeSelector}>
        <TouchableOpacity
          style={[styles.modeButton, tool !== 'stickers' && styles.modeButtonActive]}
          onPress={() => {
            setTool('paint');
            setShowStickers(false);
          }}
          activeOpacity={0.7}
        >
          <Text style={styles.modeEmoji}>🖌️</Text>
          <Text
            style={[
              styles.modeText,
              tool !== 'stickers' && styles.modeTextActive,
            ]}
          >
            Pintar
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.modeButton, showStickers && styles.modeButtonActive]}
          onPress={() => {
            setShowStickers(!showStickers);
            setTool('stickers');
          }}
          activeOpacity={0.7}
        >
          <Text style={styles.modeEmoji}>⭐</Text>
          <Text
            style={[styles.modeText, showStickers && styles.modeTextActive]}
          >
            Stickers
          </Text>
        </TouchableOpacity>
      </View>

      {/* Panel de stickers o paleta de colores */}
      {showStickers ? (
        <StickerPanel onSelect={handleAddSticker} />
      ) : (
        <ColorPalette
          selectedColor={selectedColor}
          onSelectColor={(color) => {
            setSelectedColor(color);
            setTool('paint');
          }}
        />
      )}

      {/* Overlay de completado */}
      {isComplete && (
        <CompletionOverlay
          onContinue={() => setIsComplete(false)}
          onGoHome={() => navigation.goBack()}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.padding,
    paddingVertical: 8,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.small,
  },
  backButtonText: {
    fontSize: 24,
  },
  title: {
    ...FONTS.subtitle,
    color: COLORS.text,
    flex: 1,
    textAlign: 'center',
  },
  toolsRow: {
    flexDirection: 'row',
    gap: 4,
  },
  toolButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.small,
  },
  toolButtonActive: {
    backgroundColor: COLORS.accent,
  },
  toolEmoji: {
    fontSize: 18,
  },
  canvasContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SIZES.padding,
  },
  canvas: {
    width: CANVAS_SIZE,
    height: CANVAS_SIZE,
    backgroundColor: COLORS.white,
    borderRadius: SIZES.cardRadius,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.medium,
    overflow: 'hidden',
  },
  modeSelector: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    paddingVertical: 8,
  },
  modeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    backgroundColor: COLORS.white,
    gap: 6,
    ...SHADOWS.small,
  },
  modeButtonActive: {
    backgroundColor: COLORS.primary,
  },
  modeEmoji: {
    fontSize: 18,
  },
  modeText: {
    ...FONTS.body,
    color: COLORS.text,
  },
  modeTextActive: {
    color: COLORS.white,
  },
});
