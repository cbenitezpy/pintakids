// PintaKids - Design System
// Colores vibrantes y amigables para niños

export const COLORS = {
  // Palette de coloreado (colores que el niño puede usar)
  palette: [
    { id: 'red', hex: '#FF4757', name: 'Rojo' },
    { id: 'orange', hex: '#FF6B35', name: 'Naranja' },
    { id: 'yellow', hex: '#FFD93D', name: 'Amarillo' },
    { id: 'green', hex: '#6BCB77', name: 'Verde' },
    { id: 'blue', hex: '#4D96FF', name: 'Azul' },
    { id: 'purple', hex: '#9B59B6', name: 'Morado' },
    { id: 'pink', hex: '#FF6B9D', name: 'Rosa' },
    { id: 'brown', hex: '#A0522D', name: 'Café' },
    { id: 'sky', hex: '#74C0FC', name: 'Celeste' },
    { id: 'lime', hex: '#C4E538', name: 'Lima' },
    { id: 'coral', hex: '#FF7675', name: 'Coral' },
    { id: 'teal', hex: '#00CEC9', name: 'Turquesa' },
  ],

  // UI colors
  background: '#FFF8E7',
  card: '#FFFFFF',
  cardShadow: '#00000015',
  primary: '#FF6B35',
  secondary: '#4D96FF',
  accent: '#FFD93D',
  text: '#2D3436',
  textLight: '#636E72',
  border: '#DFE6E9',
  success: '#6BCB77',
  white: '#FFFFFF',
};

export const SIZES = {
  colorCircle: 52,
  colorCircleSmall: 40,
  stickerSize: 80,
  buttonRadius: 20,
  cardRadius: 24,
  padding: 16,
  paddingLarge: 24,
  headerHeight: 60,
  toolbarHeight: 80,
  paletteHeight: 100,
};

export const FONTS = {
  title: { fontSize: 28, fontWeight: '800' },
  subtitle: { fontSize: 20, fontWeight: '700' },
  body: { fontSize: 16, fontWeight: '600' },
  caption: { fontSize: 14, fontWeight: '500' },
};

export const SHADOWS = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
};
