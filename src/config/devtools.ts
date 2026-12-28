/**
 * @description Feature flag centralizzati per gli strumenti di sviluppo di Ccecca.
 *
 * `import.meta.env.DEV` vale:
 * - `true` in locale quando lanci `npm run dev`
 * - `false` automaticamente in produzione (`npm run build`)
 */
const IS_DEV_MODE = import.meta.env.DEV;

/** Mostra/nasconde il pulsante "Colores" nell'Header e il pannello con le palette + color picker. */
export const ENABLE_THEME_PANEL_TOOL = IS_DEV_MODE && true;

/** Mostra/nasconde il modulo plug-and-play PaletteSwapperTool in basso a destra. */
export const ENABLE_PALETTE_SWAPPER_TOOL = IS_DEV_MODE && true;
