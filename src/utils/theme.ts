import type { PaletteColors, ThemePreset } from '../types/domain';

/**
 * @description Elenco delle palette a 5 colori disponibili nel Theme Studio.
 */
//Color Palette: #272643, #ffffff, #e3f6f5, #bae8e8, #2c698d
export const THEME_PRESETS: readonly ThemePreset[] = [
  {
    id: 'palette-1',
    name: { es: 'Paleta 1', qu: 'Llimpi 1' },
    colors: {
      background: '#F6EFE6',
      surface: '#E9DDD0',
      text: '#2C221E',
      primary: '#C85A32',
      secondary: '#3F7D63',
    },
  },
  {
    id: 'palette-2',
    name: { es: 'Paleta 2', qu: 'Llimpi 2' },
    colors: {
      background: '#1C1613',
      surface: '#2A211C',
      text: '#F5ECE4',
      primary: '#E5A93C',
      secondary: '#E06D44',
    },
  },
  {
    id: 'palette-3',
    name: { es: 'Paleta 3', qu: 'Llimpi 3' },
    colors: {
      background: '#F5F5F7',
      surface: '#FFFFFF',
      text: '#1D1D1F',
      primary: '#0071E3',
      secondary: '#FF6B35',
    },
  },
  {
    id: 'palette-4',
    name: { es: 'Paleta 4', qu: 'Llimpi 4' },
    colors: {
      background: '#0F172A',
      surface: '#1E293B',
      text: '#F8FAFC',
      primary: '#38BDF8',
      secondary: '#FB923C',
    },
  },
  {
    id: 'palette-5',
    name: { es: 'Paleta 5', qu: 'Llimpi 5' },
    colors: {
      background: '#FCEEE6',
      surface: '#FFFBF8',
      text: '#3B1F2B',
      primary: '#D64550',
      secondary: '#E09F3E',
    },
  },
  {
    id: 'palette-6',
    name: { es: 'Paleta 6', qu: 'Llimpi 6' },
    colors: {
      background: '#E8F0EE',
      surface: '#FFFFFF',
      text: '#132A2E',
      primary: '#0F766E',
      secondary: '#D97706',
    },
  },
  {
    id: 'palette-7',
    name: { es: 'Paleta 7', qu: 'Llimpi 7' },
    colors: {
      background: '#272643',
      surface: '#ffffff',
      text: '#e3f6f5',
      primary: '#bae8e8',
      secondary: '#2c698d',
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
  return getRelativeLuminance(hex) > 0.45 ? '#161C24' : '#FFFFFF';
}

/**
 * Applica i 5 colori principali e le loro sfumature derivate al `:root` del documento.
 */
export function applyPaletteToDocument(palette: PaletteColors): void {
  const root = document.documentElement.style;
  const isLightTheme = getRelativeLuminance(palette.background) > 0.45;

  const bgAlt = isLightTheme
    ? mixHex(palette.background, palette.text, 0.04)
    : mixHex(palette.background, palette.surface, 0.45);
  const surfaceRaised = isLightTheme
    ? mixHex(palette.surface, '#FFFFFF', 0.48)
    : mixHex(palette.surface, palette.text, 0.07);
  const inputBg = isLightTheme
    ? mixHex(palette.surface, '#FFFFFF', 0.7)
    : mixHex(palette.background, palette.surface, 0.35);

  root.setProperty('--c-bg', palette.background);
  root.setProperty('--c-bg-alt', bgAlt);
  root.setProperty('--c-bg-glass', hexToRgba(palette.background, 0.88));
  root.setProperty('--c-bg-glow-1', hexToRgba(palette.primary, isLightTheme ? 0.07 : 0.18));
  root.setProperty('--c-bg-glow-2', hexToRgba(palette.secondary, isLightTheme ? 0.07 : 0.16));
  root.setProperty('--c-surface', palette.surface);
  root.setProperty('--c-surface-raised', surfaceRaised);
  root.setProperty('--c-input-bg', inputBg);

  root.setProperty('--c-text', palette.text);
  root.setProperty('--c-text-muted', hexToRgba(palette.text, 0.74));
  root.setProperty('--c-text-soft', hexToRgba(palette.text, 0.56));
  root.setProperty('--c-on-text', getContrastInk(palette.text));

  root.setProperty('--c-border', hexToRgba(palette.text, isLightTheme ? 0.12 : 0.16));
  root.setProperty('--c-border-strong', hexToRgba(palette.text, isLightTheme ? 0.24 : 0.28));

  root.setProperty('--c-primary', palette.primary);
  root.setProperty(
    '--c-primary-hover',
    mixHex(palette.primary, isLightTheme ? '#000000' : '#FFFFFF', 0.12)
  );
  root.setProperty('--c-primary-soft', hexToRgba(palette.primary, isLightTheme ? 0.14 : 0.22));
  root.setProperty('--c-primary-glow', hexToRgba(palette.primary, isLightTheme ? 0.24 : 0.32));
  root.setProperty('--c-on-primary', getContrastInk(palette.primary));

  root.setProperty('--c-secondary', palette.secondary);
  root.setProperty('--c-secondary-soft', hexToRgba(palette.secondary, isLightTheme ? 0.14 : 0.22));
  root.setProperty('--c-on-secondary', getContrastInk(palette.secondary));

  root.setProperty(
    '--c-shadow',
    isLightTheme ? hexToRgba(palette.text, 0.09) : 'rgba(0, 0, 0, 0.38)'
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
