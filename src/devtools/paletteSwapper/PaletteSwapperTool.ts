import './paletteSwapper.css';

import type { Store } from '../../state/store';
import type { AppState, PaletteColors } from '../../types/domain';
import { el, mountChildren } from '../../utils/dom';
import type {
  MountSwapperParamsInterface,
  PaletteSwapperParamsInterface,
  SwapPaletteColorsParamsInterface,
  SwapperSlotDescriptorInterface,
} from './interfaces';
import type { PaletteColorKey } from './types';

const CUSTOM_PRESET_ID = 'custom';
const DRAG_THRESHOLD_PX = 6;

const SLOT_DESCRIPTORS: readonly SwapperSlotDescriptorInterface[] = [
  { key: 'background', shortLabel: 'BG' },
  { key: 'surface', shortLabel: 'Card' },
  { key: 'text', shortLabel: 'Text' },
  { key: 'primary', shortLabel: 'Acc 1' },
  { key: 'secondary', shortLabel: 'Acc 2' },
];

function isPaletteColorKey(value: string | undefined): value is PaletteColorKey {
  return (
    value === 'background' ||
    value === 'surface' ||
    value === 'text' ||
    value === 'primary' ||
    value === 'secondary'
  );
}

/**
 * @description Funzione pura che scambia i valori HEX tra due ruoli della palette senza mutare l'oggetto originale.
 * @param {SwapPaletteColorsParamsInterface} params - Palette corrente e chiavi sorgente/destinazione.
 * @returns {PaletteColors} Una nuova palette con i due colori scambiati.
 * @example
 * const next = swapPaletteColors({ palette, sourceKey: 'surface', targetKey: 'background' });
 */
export function swapPaletteColors({
  palette,
  sourceKey,
  targetKey,
}: SwapPaletteColorsParamsInterface): PaletteColors {
  if (sourceKey === targetKey) {
    return palette;
  }

  return {
    ...palette,
    [sourceKey]: palette[targetKey],
    [targetKey]: palette[sourceKey],
  };
}

/**
 * @description Sottomodulo DevTool isolato per scambiare i 5 ruoli colore con Pointer Events
 * (Drag & Drop unificato su mobile touch + desktop + swap in 2 clic).
 */
export class PaletteSwapperTool {
  readonly #store: Store<AppState>;
  readonly #root: HTMLElement;
  readonly #slotsContainer: HTMLElement;
  readonly #toggleBtn: HTMLButtonElement;
  #selectedKey: PaletteColorKey | null = null;
  #pointerSourceKey: PaletteColorKey | null = null;
  #startX = 0;
  #startY = 0;
  #isDragging = false;
  #suppressNextClick = false;
  #hoveredSlotEl: HTMLElement | null = null;
  #isCollapsed = false;
  #unsubscribe: (() => void) | null = null;

  /**
   * @description Inizializza il tool ricevendo lo store tramite Dependency Injection.
   * @param {PaletteSwapperParamsInterface} params - Dipendenze iniettate.
   */
  constructor({ store }: PaletteSwapperParamsInterface) {
    this.#store = store;
    this.#slotsContainer = el('div', { className: 'palette-swapper__slots' });
    this.#toggleBtn = el('button', {
      className: 'palette-swapper__toggle',
      attrs: { type: 'button' },
      text: '−',
    });

    this.#toggleBtn.addEventListener('click', () => {
      this.#isCollapsed = !this.#isCollapsed;
      this.#root.classList.toggle('is-collapsed', this.#isCollapsed);
      this.#toggleBtn.textContent = this.#isCollapsed ? '+' : '−';
    });

    this.#root = el('aside', { className: 'palette-swapper', attrs: { 'aria-label': 'Palette Swapper' } }, [
      el('div', { className: 'palette-swapper__head' }, [
        el('span', { className: 'palette-swapper__title', text: 'DEV · Swap 5 Colori' }),
        this.#toggleBtn,
      ]),
      this.#slotsContainer,
      el('p', {
        className: 'palette-swapper__hint',
        text: 'Trascina (anche su mobile) o clicca 2 colori per scambiarli.',
      }),
    ]);
  }

  /**
   * @description Monta il widget nel DOM e si sottoscrive agli aggiornamenti dello store.
   * @param {MountSwapperParamsInterface} [params={}] - Genitore DOM in cui montare il widget.
   */
  public mount({ parent = document.body }: MountSwapperParamsInterface = {}): void {
    parent.appendChild(this.#root);
    this.#renderSlots(this.#store.getState().palette);
    this.#unsubscribe = this.#store.subscribe((state) => {
      this.#renderSlots(state.palette);
    });
  }

  /**
   * @description Rimuove il widget dal DOM e pulisce la sottoscrizione allo store.
   */
  public destroy(): void {
    this.#unsubscribe?.();
    this.#unsubscribe = null;
    this.#root.remove();
  }

  #renderSlots(palette: PaletteColors): void {
    const slots = SLOT_DESCRIPTORS.map((descriptor) =>
      this.#createInteractiveSlot(descriptor, palette[descriptor.key])
    );
    mountChildren(this.#slotsContainer, slots);
  }

  #swapRoles(sourceKey: PaletteColorKey, targetKey: PaletteColorKey): void {
    if (sourceKey === targetKey) {
      return;
    }
    this.#store.setState((prev) => ({
      ...prev,
      activePresetId: CUSTOM_PRESET_ID,
      palette: swapPaletteColors({
        palette: prev.palette,
        sourceKey,
        targetKey,
      }),
    }));
  }

  #handleSlotClick(clickedKey: PaletteColorKey): void {
    if (this.#selectedKey === null) {
      this.#selectedKey = clickedKey;
      this.#renderSlots(this.#store.getState().palette);
      return;
    }

    if (this.#selectedKey === clickedKey) {
      this.#selectedKey = null;
      this.#renderSlots(this.#store.getState().palette);
      return;
    }

    const sourceKey = this.#selectedKey;
    this.#selectedKey = null;
    this.#swapRoles(sourceKey, clickedKey);
  }

  #findSlotAtPoint(clientX: number, clientY: number): HTMLElement | null {
    const elementUnderPointer = document.elementFromPoint(clientX, clientY);
    return elementUnderPointer?.closest<HTMLElement>('[data-color-key]') ?? null;
  }

  #clearDropHighlight(): void {
    this.#hoveredSlotEl?.classList.remove('is-drop-target');
    this.#hoveredSlotEl = null;
  }

  #createInteractiveSlot(
    descriptor: SwapperSlotDescriptorInterface,
    hexColor: string
  ): HTMLElement {
    const isSelected = this.#selectedKey === descriptor.key;
    const swatch = el('span', { className: 'swap-slot__swatch' });
    swatch.style.backgroundColor = hexColor;

    const slot = el(
      'div',
      {
        className: `swap-slot ${isSelected ? 'is-selected' : ''}`,
        dataset: { colorKey: descriptor.key },
        attrs: {
          role: 'button',
          tabindex: '0',
          title: `${descriptor.key}: ${hexColor}`,
        },
      },
      [
        swatch,
        el('span', { className: 'swap-slot__label', text: descriptor.shortLabel }),
        el('code', { className: 'swap-slot__hex', text: hexColor.toUpperCase() }),
      ]
    );

    slot.addEventListener('click', () => {
      if (this.#suppressNextClick) {
        this.#suppressNextClick = false;
        return;
      }
      this.#handleSlotClick(descriptor.key);
    });

    slot.addEventListener('pointerdown', (event: PointerEvent) => {
      if (event.button !== 0 && event.pointerType === 'mouse') {
        return;
      }
      this.#pointerSourceKey = descriptor.key;
      this.#startX = event.clientX;
      this.#startY = event.clientY;
      this.#isDragging = false;
      slot.setPointerCapture(event.pointerId);
    });

    slot.addEventListener('pointermove', (event: PointerEvent) => {
      if (this.#pointerSourceKey !== descriptor.key) {
        return;
      }

      const movedDistance = Math.hypot(
        event.clientX - this.#startX,
        event.clientY - this.#startY
      );

      if (!this.#isDragging && movedDistance < DRAG_THRESHOLD_PX) {
        return;
      }

      if (!this.#isDragging) {
        this.#isDragging = true;
        slot.classList.add('is-dragging');
      }

      const targetSlot = this.#findSlotAtPoint(event.clientX, event.clientY);
      if (targetSlot !== this.#hoveredSlotEl) {
        this.#clearDropHighlight();
        if (targetSlot && targetSlot !== slot) {
          targetSlot.classList.add('is-drop-target');
          this.#hoveredSlotEl = targetSlot;
        }
      }
    });

    const finishPointer = (event: PointerEvent): void => {
      if (this.#pointerSourceKey !== descriptor.key) {
        return;
      }

      const wasDragging = this.#isDragging;
      const sourceKey = this.#pointerSourceKey;

      this.#pointerSourceKey = null;
      this.#isDragging = false;
      slot.classList.remove('is-dragging');
      this.#clearDropHighlight();

      if (slot.hasPointerCapture(event.pointerId)) {
        slot.releasePointerCapture(event.pointerId);
      }

      if (wasDragging) {
        this.#suppressNextClick = true;
        const targetSlot = this.#findSlotAtPoint(event.clientX, event.clientY);
        const targetKey = targetSlot?.dataset['colorKey'];
        if (isPaletteColorKey(targetKey) && targetKey !== sourceKey) {
          this.#selectedKey = null;
          this.#swapRoles(sourceKey, targetKey);
        }
      }
    };

    slot.addEventListener('pointerup', finishPointer);
    slot.addEventListener('pointercancel', finishPointer);

    return slot;
  }
}
