/**
 * Utility DOM tipizzate in TypeScript puro.
 *
 * `K extends keyof HTMLElementTagNameMap` è un Generic vincolato:
 * quando scrivi `el('button', ...)` TypeScript sa automaticamente che il valore di ritorno
 * è un `HTMLButtonElement`, quando scrivi `el('input', ...)` è un `HTMLInputElement`, ecc.
 */

export type ChildNodeLike = Node | string | number | null | undefined | false;

export interface ElementOptions {
  readonly className?: string;
  readonly id?: string;
  readonly attrs?: Readonly<Record<string, string>>;
  readonly dataset?: Readonly<Record<string, string>>;
  readonly text?: string;
}

export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  options: ElementOptions = {},
  children: readonly ChildNodeLike[] = []
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);

  if (options.className) {
    element.className = options.className;
  }
  if (options.id) {
    element.id = options.id;
  }
  if (options.attrs) {
    for (const [key, value] of Object.entries(options.attrs)) {
      element.setAttribute(key, value);
    }
  }
  if (options.dataset) {
    for (const [key, value] of Object.entries(options.dataset)) {
      element.dataset[key] = value;
    }
  }
  if (options.text !== undefined) {
    element.textContent = options.text;
  }

  for (const child of children) {
    if (child === null || child === undefined || child === false) {
      continue;
    }
    if (typeof child === 'string' || typeof child === 'number') {
      element.appendChild(document.createTextNode(String(child)));
    } else {
      element.appendChild(child);
    }
  }

  return element;
}

/** Svuota un contenitore DOM e inserisce i nuovi nodi in modo sicuro (niente innerHTML). */
export function mountChildren(parent: HTMLElement, children: readonly ChildNodeLike[]): void {
  parent.replaceChildren();
  for (const child of children) {
    if (child === null || child === undefined || child === false) {
      continue;
    }
    if (typeof child === 'string' || typeof child === 'number') {
      parent.appendChild(document.createTextNode(String(child)));
    } else {
      parent.appendChild(child);
    }
  }
}

/** Restituisce un elemento obbligatorio o lancia un errore esplicito all'avvio. */
export function requireElement<T extends HTMLElement>(selector: string): T {
  const found = document.querySelector<T>(selector);
  if (!found) {
    throw new Error(`Elemento DOM obbligatorio non trovato: "${selector}"`);
  }
  return found;
}
