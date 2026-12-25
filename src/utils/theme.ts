import type { PaletteColors, ThemePreset } from '../types/domain';

export const THEME_PRESETS: readonly ThemePreset[] = [
  {
    id: 'pietra-terracotta',
    name: { es: 'Piedra y Terracota', it: 'Pietra e Terracotta' },
    colors: {
      background: '#1A1411',
      surface: '#281F1A',
      text: '#F7EFE5',
      primary: '#D9532F',
      secondary: '#E8A849',
    },
  },
  {
    id: 'notte-acqua',
    name: { es: 'Noche Andina y Agua', it: 'Notte Andina e Acqua' },
    colors: {
      background: '#0C141D',
      surface: '#152232',
      text: '#F1F5F9',
      primary: '#14B8A6',
      secondary: '#F59E0B',
    },
  },
  {
    id: 'valle-verde',
    name: { es: 'Valle Verde y Piedra', it: 'Valle Verde e Pietra' },
    colors: {
      background: '#111A16',
      surface: '#1B2922',
      text: '#F2F6F0',
      primary: '#3AA66B',
      secondary: '#E5A84B',
    },
  },
  {
    id: 'luce-andina',
    name: { es: 'Luz Andina (Claro)', it: 'Luce Andina (Chiaro)' },
    colors: {
      background: '#F4EDE3',
      surface: '#FFFBF5',
      text: '#231A15',
      primary: '#C44827',
      secondary: '#187B82',
    },
  },
  {
    id: 'manta-ayacucho',
    name: { es: 'Manta Ayacuchana', it: 'Tessuto Ayacuchano' },
    colors: {
      background: '#1A1015',
      surface: '#291922',
      text: '#FBF2F5',
      primary: '#E04868',
      secondary: '#EAB308',
    },
  },
];

export const DEFAULT_PRESET: ThemePreset = THEME_PRESETS[0]!;

interface Rgb {
  readonly r: number;
  readonly g: number;
  readonly b: number;
}

const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;

export function isValidHexColor(value: unknown): value is string {
  return typeof value === 'string' && HEX_COLOR_RE.test(value);
}

export function isPaletteColors(value: unknown): value is PaletteColors {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const obj = value as Record<string, unknown>;
  return (
    isValidHexColor(obj['background']) &&
    isValidHexColor(obj['surface']) &&
    isValidHexColor(obj['text']) &&
    isValidHexColor(obj['primary']) &&
    isValidHexColor(obj['secondary'])
  );
}

function hexToRgb(hex: string): Rgb {
  const clean = hex.replace('#', '');
  const num = Number.parseInt(clean, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

function rgbToHex({ r, g, b }: Rgb): string {
  const toHex = (n: number): string =>
    Math.max(0, Math.min(255, Math.round(n)))
      .toString(16)
      .padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function mixHex(hexA: string, hexB: string, weightB: number): string {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const wA = 1 - weightB;
  return rgbToHex({
    r: a.r * wA + b.r * weightB,
    g: a.g * wA + b.g * weightB,
    b: a.b * wA + b.b * weightB,
  });
}

function hexToRgba(hex: string, alpha: number): string {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/** Calcola la luminanza relativa (WCAG) per garantire testo sempre leggibile su qualsiasi colore. */
function getRelativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const channel = (c: number): number => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function getContrastInk(hex: string): string {
  return getRelativeLuminance(hex) > 0.42 ? '#161210' : '#FFFFFF';
}

/**
 * Applica i 5 colori principali e le loro sfumature derivate al `:root` del documento.
 * Così tutto il sito resta coerente con una singola palette a 5 colori.
 */
export function applyPaletteToDocument(palette: PaletteColors): void {
  const root = document.documentElement.style;
  const isLightTheme = getRelativeLuminance(palette.background) > 0.45;

  const bgAlt = mixHex(palette.background, palette.surface, 0.45);
  const surfaceRaised = mixHex(palette.surface, palette.text, isLightTheme ? 0.03 : 0.06);
  const inputBg = mixHex(palette.background, palette.surface, isLightTheme ? 0.85 : 0.35);

  root.setProperty('--c-bg', palette.background);
  root.setProperty('--c-bg-alt', bgAlt);
  root.setProperty('--c-bg-glass', hexToRgba(palette.background, 0.84));
  root.setProperty('--c-surface', palette.surface);
  root.setProperty('--c-surface-raised', surfaceRaised);
  root.setProperty('--c-input-bg', inputBg);

  root.setProperty('--c-text', palette.text);
  root.setProperty('--c-text-muted', hexToRgba(palette.text, 0.72));
  root.setProperty('--c-text-soft', hexToRgba(palette.text, 0.54));

  root.setProperty('--c-border', hexToRgba(palette.text, isLightTheme ? 0.14 : 0.15));
  root.setProperty('--c-border-strong', hexToRgba(palette.text, isLightTheme ? 0.24 : 0.28));

  root.setProperty('--c-primary', palette.primary);
  root.setProperty('--c-primary-hover', mixHex(palette.primary, palette.text, 0.14));
  root.setProperty('--c-primary-soft', hexToRgba(palette.primary, isLightTheme ? 0.14 : 0.22));
  root.setProperty('--c-primary-glow', hexToRgba(palette.primary, 0.32));
  root.setProperty('--c-on-primary', getContrastInk(palette.primary));

  root.setProperty('--c-secondary', palette.secondary);
  root.setProperty('--c-secondary-soft', hexToRgba(palette.secondary, isLightTheme ? 0.15 : 0.2));
  root.setProperty('--c-on-secondary', getContrastInk(palette.secondary));

  root.setProperty(
    '--c-shadow',
    isLightTheme ? 'rgba(28, 20, 14, 0.09)' : 'rgba(0, 0, 0, 0.38)'
  );
}

export function formatPaletteCss(palette: PaletteColors): string {
  return [
    ':root {',
    `  --c-bg: ${palette.background};`,
    `  --c-surface: ${palette.surface};`,
    `  --c-text: ${palette.text};`,
    `  --c-primary: ${palette.primary};`,
    `  --c-secondary: ${palette.secondary};`,
    '}',
  ].join('\n');
}
