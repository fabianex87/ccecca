import type { Store } from '../../state/store';
import type { AppState, PaletteColors } from '../../types/domain';
import type { PaletteColorKey } from './types';

/**
 * @description Parametri del costruttore per iniettare le dipendenze in `PaletteSwapperTool`.
 */
export interface PaletteSwapperParamsInterface {
  /** Istanza dello store applicativo su cui leggere e aggiornare la palette attiva. */
  readonly store: Store<AppState>;
}

/**
 * @description Parametri per il montaggio del widget devtool nel DOM.
 */
export interface MountSwapperParamsInterface {
  /** Contenitore DOM in cui montare la barra flottante (default: `document.body`). */
  readonly parent?: HTMLElement;
}

/**
 * @description Parametri per la funzione pura di scambio tra due ruoli colore.
 */
export interface SwapPaletteColorsParamsInterface {
  /** Palette attuale (immutabile). */
  readonly palette: PaletteColors;
  /** Ruolo colore trascinato (sorgente). */
  readonly sourceKey: PaletteColorKey;
  /** Ruolo colore di destinazione su cui avviene il drop. */
  readonly targetKey: PaletteColorKey;
}

/**
 * @description Metadati di visualizzazione per ciascuno dei 5 slot trascinabili.
 */
export interface SwapperSlotDescriptorInterface {
  /** Chiave tipizzata del ruolo colore. */
  readonly key: PaletteColorKey;
  /** Etichetta compatta mostrata sotto il quadratino colore. */
  readonly shortLabel: string;
}
