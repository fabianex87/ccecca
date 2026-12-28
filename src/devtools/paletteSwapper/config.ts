/**
 * @description Feature flag centralizzati per gli strumenti di design/sviluppo (solo per te!).
 *
 * `import.meta.env.DEV` vale:
 * - `true` in locale quando lanci `npm run dev`
 * - `false` automaticamente quando fai `npm run build` per il sito online pubblico!
 *
 * Se vuoi nascondere uno strumento anche in locale, cambia `true` in `false` qui sotto.
 */
const IS_DEV_MODE = import.meta.env.DEV;

/** Mostra/nasconde il pulsante "Colores" nell'Header e il pannello con le 7 palette + color picker. */
export const ENABLE_THEME_PANEL_TOOL = IS_DEV_MODE && true;

/** Mostra/nasconde la barra flottante Drag & Drop / 2-clic in basso a destra. */
export const ENABLE_PALETTE_SWAPPER_TOOL = IS_DEV_MODE && true;
