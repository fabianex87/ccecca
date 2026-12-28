import type { PageId } from '../types/domain';

/**
 * @description Elenco centralizzato delle pagine valide della SPA (evita magic strings sparse).
 */
export const VALID_PAGE_IDS: readonly PageId[] = [
  'inicio',
  'lugares',
  'costumbres',
  'calendario',
  'quechua',
  'compartir',
];

/**
 * @description Pagina iniziale di fallback quando l'hash URL è vuoto o non valido.
 */
export const DEFAULT_PAGE_ID: PageId = 'inicio';

/**
 * @description Parametri per la funzione di parsing dell'hash URL.
 */
export interface ParsePageParamsInterface {
  /** Stringa grezza di `window.location.hash` (es. `'#lugares'`). */
  readonly rawHash?: string;
}

/**
 * @description Parametri per la navigazione verso una vista specifica.
 */
export interface NavigateToPageParamsInterface {
  /** Identificativo tipizzato della pagina di destinazione. */
  readonly pageId: PageId;
}

/**
 * @description Type Guard che verifica se una stringa corrisponde a un `PageId` valido.
 * @param {string} value - Valore pulito dall'hash URL.
 * @returns {boolean} `true` se `value` è presente in `VALID_PAGE_IDS`.
 */
export function isPageId(value: string): value is PageId {
  return (VALID_PAGE_IDS as readonly string[]).includes(value);
}

/**
 * @description Converte l'hash del browser (es. `'#calendario'`) in un `PageId` sicuro con graceful degradation.
 * @param {ParsePageParamsInterface} [params={}] - Oggetto destrutturato contenente `rawHash`.
 * @returns {PageId} La pagina valida trovata oppure `DEFAULT_PAGE_ID`.
 * @example
 * const page = parsePageFromHash({ rawHash: '#costumbres' }); // 'costumbres'
 */
export function parsePageFromHash({
  rawHash = '',
}: ParsePageParamsInterface = {}): PageId {
  const cleaned = rawHash.replace(/^#/, '').trim().toLowerCase();

  if (isPageId(cleaned)) {
    return cleaned;
  }

  return DEFAULT_PAGE_ID;
}

/**
 * @description Aggiorna l'hash del browser e riporta lo scroll in cima alla nuova vista.
 * @param {NavigateToPageParamsInterface} params - Destinazione di navigazione.
 */
export function navigateToPage({ pageId }: NavigateToPageParamsInterface): void {
  const nextHash = `#${pageId}`;
  if (window.location.hash !== nextHash) {
    window.location.hash = nextHash;
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
