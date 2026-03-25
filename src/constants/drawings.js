// Definiciones de dibujos para colorear
export const CATEGORIES = [
  { id: 'animals', name: 'Animales', emoji: '🐱' },
  { id: 'nature', name: 'Naturaleza', emoji: '🌸' },
  { id: 'vehicles', name: 'Vehículos', emoji: '🚗' },
  { id: 'fantasy', name: 'Fantasía', emoji: '🦄' },
];

export const DRAWINGS = [
  {
    id: 'cat', name: 'Gatito', category: 'animals', thumbnail: '#FFE4E1', viewBox: '0 0 300 300',
    paths: [
      { id: 'cat-body', d: 'M150 280 C80 280 40 230 40 180 C40 130 70 100 100 90 L100 50 L130 80 L170 80 L200 50 L200 90 C230 100 260 130 260 180 C260 230 220 280 150 280 Z', defaultFill: '#F0F0F0', stroke: '#333333', strokeWidth: 3 },
      { id: 'cat-left-ear', d: 'M100 90 L100 50 L130 80 Z', defaultFill: '#F8F8F8', stroke: '#333333', strokeWidth: 3 },
      { id: 'cat-right-ear', d: 'M170 80 L200 50 L200 90 Z', defaultFill: '#F8F8F8', stroke: '#333333', strokeWidth: 3 },
      { id: 'cat-left-eye', d: 'M120 150 C120 140 135 130 135 150 C135 160 120 160 120 150 Z', defaultFill: '#F8F8F8', stroke: '#333333', strokeWidth: 2 },
      { id: 'cat-right-eye', d: 'M165 150 C165 140 180 130 180 150 C180 160 165 160 165 150 Z', defaultFill: '#F8F8F8', stroke: '#333333', strokeWidth: 2 },
      { id: 'cat-nose', d: 'M145 175 L150 185 L155 175 Z', defaultFill: '#F8F8F8', stroke: '#333333', strokeWidth: 2 },
      { id: 'cat-belly', d: 'M110 200 C110 180 190 180 190 200 C190 250 110 250 110 200 Z', defaultFill: '#FAFAFA', stroke: '#333333', strokeWidth: 2 },
    ],
  },
  {
    id: 'flower', name: 'Flor', category: 'nature', thumbnail: '#E8F5E9', viewBox: '0 0 300 300',
    paths: [
      { id: 'flower-stem', d: 'M145 180 L145 280 L155 280 L155 180 Z', defaultFill: '#F0F0F0', stroke: '#333333', strokeWidth: 2 },
      { id: 'flower-left-leaf', d: 'M145 230 C120 220 100 240 110 260 C120 250 140 240 145 230 Z', defaultFill: '#F0F0F0', stroke: '#333333', strokeWidth: 2 },
      { id: 'flower-right-leaf', d: 'M155 220 C180 210 200 230 190 250 C180 240 160 230 155 220 Z', defaultFill: '#F0F0F0', stroke: '#333333', strokeWidth: 2 },
      { id: 'flower-petal-top', d: 'M150 70 C130 70 120 90 130 110 C140 100 160 100 170 110 C180 90 170 70 150 70 Z', defaultFill: '#F8F8F8', stroke: '#333333', strokeWidth: 2 },
      { id: 'flower-petal-right', d: 'M170 110 C180 90 200 90 210 110 C210 130 200 140 180 140 C190 130 180 120 170 110 Z', defaultFill: '#F8F8F8', stroke: '#333333', strokeWidth: 2 },
      { id: 'flower-petal-bottom-right', d: 'M180 140 C200 140 200 160 190 175 C180 180 160 180 155 170 C165 165 175 155 180 140 Z', defaultFill: '#F8F8F8', stroke: '#333333', strokeWidth: 2 },
      { id: 'flower-petal-bottom-left', d: 'M145 170 C140 180 120 180 110 175 C100 160 100 140 120 140 C125 155 135 165 145 170 Z', defaultFill: '#F8F8F8', stroke: '#333333', strokeWidth: 2 },
      { id: 'flower-petal-left', d: 'M120 140 C100 140 90 130 90 110 C90 90 110 90 130 110 C125 120 120 130 120 140 Z', defaultFill: '#F8F8F8', stroke: '#333333', strokeWidth: 2 },
      { id: 'flower-center', d: 'M150 140 m-25 0 a25,25 0 1,0 50,0 a25,25 0 1,0 -50,0', defaultFill: '#FAFAFA', stroke: '#333333', strokeWidth: 2 },
    ],
  },
  {
    id: 'car', name: 'Carro', category: 'vehicles', thumbnail: '#E3F2FD', viewBox: '0 0 300 300',
    paths: [
      { id: 'car-body', d: 'M30 180 L30 140 L80 140 L110 90 L220 90 L250 140 L280 140 L280 180 L30 180 Z', defaultFill: '#F0F0F0', stroke: '#333333', strokeWidth: 3 },
      { id: 'car-roof', d: 'M110 90 L130 50 L200 50 L220 90 Z', defaultFill: '#F8F8F8', stroke: '#333333', strokeWidth: 3 },
      { id: 'car-window-left', d: 'M120 88 L135 58 L160 58 L160 88 Z', defaultFill: '#E8F4FD', stroke: '#333333', strokeWidth: 2 },
      { id: 'car-window-right', d: 'M168 88 L168 58 L195 58 L210 88 Z', defaultFill: '#E8F4FD', stroke: '#333333', strokeWidth: 2 },
      { id: 'car-wheel-left', d: 'M90 180 m-30 0 a30,30 0 1,0 60,0 a30,30 0 1,0 -60,0', defaultFill: '#F0F0F0', stroke: '#333333', strokeWidth: 3 },
      { id: 'car-wheel-right', d: 'M220 180 m-30 0 a30,30 0 1,0 60,0 a30,30 0 1,0 -60,0', defaultFill: '#F0F0F0', stroke: '#333333', strokeWidth: 3 },
      { id: 'car-headlight', d: 'M265 145 L280 145 L280 165 L265 165 Z', defaultFill: '#FAFAFA', stroke: '#333333', strokeWidth: 2 },
      { id: 'car-bumper', d: 'M30 180 L30 200 L280 200 L280 180 Z', defaultFill: '#F0F0F0', stroke: '#333333', strokeWidth: 2 },
    ],
  },
  {
    id: 'unicorn', name: 'Unicornio', category: 'fantasy', thumbnail: '#F3E5F5', viewBox: '0 0 300 300',
    paths: [
      { id: 'uni-body', d: 'M80 180 C80 140 120 120 160 120 C200 120 240 140 240 180 C240 220 200 250 160 250 C120 250 80 220 80 180 Z', defaultFill: '#F0F0F0', stroke: '#333333', strokeWidth: 3 },
      { id: 'uni-head', d: 'M200 120 C200 80 240 60 250 80 C260 70 270 80 265 95 C280 100 270 120 255 115 C250 130 230 135 210 125 Z', defaultFill: '#F8F8F8', stroke: '#333333', strokeWidth: 3 },
      { id: 'uni-horn', d: 'M255 80 L265 30 L245 75 Z', defaultFill: '#FAFAFA', stroke: '#333333', strokeWidth: 2 },
      { id: 'uni-mane', d: 'M210 80 C200 70 190 80 195 95 C185 90 180 100 190 110 C180 110 180 125 195 120 L210 125 C220 110 220 90 210 80 Z', defaultFill: '#F8F8F8', stroke: '#333333', strokeWidth: 2 },
      { id: 'uni-tail', d: 'M80 170 C60 150 40 160 50 180 C35 175 30 190 45 195 C30 200 35 215 50 210 C45 225 60 230 65 215 L80 200 Z', defaultFill: '#F8F8F8', stroke: '#333333', strokeWidth: 2 },
      { id: 'uni-leg-fl', d: 'M130 240 L125 280 L140 280 L140 240 Z', defaultFill: '#F0F0F0', stroke: '#333333', strokeWidth: 2 },
      { id: 'uni-leg-fr', d: 'M175 240 L170 280 L185 280 L185 240 Z', defaultFill: '#F0F0F0', stroke: '#333333', strokeWidth: 2 },
      { id: 'uni-leg-bl', d: 'M105 235 L100 280 L115 280 L115 240 Z', defaultFill: '#F0F0F0', stroke: '#333333', strokeWidth: 2 },
      { id: 'uni-leg-br', d: 'M200 235 L195 280 L210 280 L210 240 Z', defaultFill: '#F0F0F0', stroke: '#333333', strokeWidth: 2 },
      { id: 'uni-eye', d: 'M250 95 m-5 0 a5,5 0 1,0 10,0 a5,5 0 1,0 -10,0', defaultFill: '#333333', stroke: '#333333', strokeWidth: 1 },
    ],
  },
];

export const STICKERS = [
  { id: 'star', emoji: '⭐', category: 'shapes' },
  { id: 'heart', emoji: '❤️', category: 'shapes' },
  { id: 'sparkle', emoji: '✨', category: 'effects' },
  { id: 'rainbow', emoji: '🌈', category: 'nature' },
  { id: 'butterfly', emoji: '🦋', category: 'nature' },
  { id: 'crown', emoji: '👑', category: 'fantasy' },
  { id: 'flower-s', emoji: '🌺', category: 'nature' },
  { id: 'moon', emoji: '🌙', category: 'nature' },
  { id: 'sun', emoji: '☀️', category: 'nature' },
  { id: 'gem', emoji: '💎', category: 'effects' },
  { id: 'bow', emoji: '🎀', category: 'shapes' },
  { id: 'cloud', emoji: '☁️', category: 'nature' },
];
