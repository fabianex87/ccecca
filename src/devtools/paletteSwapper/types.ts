import type { PaletteColors } from '../../types/domain';

/**
 * @description Chiavi valide della palette a 5 colori (`'background' | 'surface' | 'text' | 'primary' | 'secondary'`).
 */
export type PaletteColorKey = keyof PaletteColors;
