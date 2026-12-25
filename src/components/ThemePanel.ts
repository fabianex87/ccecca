import { pickText, t, type TranslationKey } from '../i18n/translations';
import type { Store } from '../state/store';
import type { AppState, Locale, PaletteColors } from '../types/domain';
import { el, mountChildren } from '../utils/dom';
import { DEFAULT_PRESET, formatPaletteCss, THEME_PRESETS } from '../utils/theme';
import type { Component } from './Header';

interface ColorFieldConfig {
  readonly key: keyof PaletteColors;
  readonly labelKey: TranslationKey;
}

const COLOR_FIELDS: readonly ColorFieldConfig[] = [
  { key: 'background', labelKey: 'themeBg' },
  { key: 'surface', labelKey: 'themeSurface' },
  { key: 'text', labelKey: 'themeText' },
  { key: 'primary', labelKey: 'themePrimary' },
  { key: 'secondary', labelKey: 'themeSecondary' },
];

export function createThemePanel(store: Store<AppState>): Component<AppState> {
  const wrapper = el('aside', {
    className: 'theme-panel',
    attrs: { 'aria-hidden': 'true' },
  });

  const titleEl = el('h3', { className: 'theme-panel__title' });
  const subtitleEl = el('p', { className: 'theme-panel__subtitle' });
  const closeBtn = el('button', {
    className: 'theme-panel__close',
    attrs: { type: 'button' },
    text: '✕',
  });
  closeBtn.addEventListener('click', () => {
    store.setState((prev) => ({ ...prev, isThemePanelOpen: false }));
  });

  const presetsLabel = el('span', { className: 'theme-panel__group-label' });
  const presetsGrid = el('div', { className: 'theme-presets' });

  const customLabel = el('span', { className: 'theme-panel__group-label' });

  // Manteniamo gli <input type="color"> montati stabilmente per trascinare i colori senza interruzioni
  const fieldRefs = COLOR_FIELDS.map((cfg) => {
    const labelEl = el('span', { className: 'color-slot__label' });
    const hexEl = el('code', { className: 'color-slot__hex' });
    const inputEl = el('input', {
      className: 'color-slot__input',
      attrs: { type: 'color', 'aria-label': cfg.key },
    });

    inputEl.addEventListener('input', () => {
      const nextValue = inputEl.value.toUpperCase();
      store.setState((prev) => ({
        ...prev,
        activePresetId: 'custom',
        palette: {
          ...prev.palette,
          [cfg.key]: nextValue,
        },
      }));
    });

    const row = el('label', { className: 'color-slot' }, [
      inputEl,
      el('span', { className: 'color-slot__meta' }, [labelEl, hexEl]),
    ]);

    return { cfg, labelEl, hexEl, inputEl, row };
  });

  const pickersGrid = el(
    'div',
    { className: 'color-slots-grid' },
    fieldRefs.map((ref) => ref.row)
  );

  const copyBtn = el('button', {
    className: 'btn btn--primary btn--sm',
    attrs: { type: 'button' },
  });
  const resetBtn = el('button', {
    className: 'btn btn--subtle btn--sm',
    attrs: { type: 'button' },
  });

  let copiedTimer: number | null = null;

  copyBtn.addEventListener('click', () => {
    const cssText = formatPaletteCss(store.getState().palette);
    void navigator.clipboard?.writeText(cssText).catch(() => undefined);
    const locale = store.getState().locale;
    copyBtn.textContent = t(locale, 'themeCopied');
    if (copiedTimer !== null) {
      window.clearTimeout(copiedTimer);
    }
    copiedTimer = window.setTimeout(() => {
      copyBtn.textContent = t(store.getState().locale, 'themeCopyCss');
      copiedTimer = null;
    }, 1800);
  });

  resetBtn.addEventListener('click', () => {
    store.setState((prev) => ({
      ...prev,
      activePresetId: DEFAULT_PRESET.id,
      palette: DEFAULT_PRESET.colors,
    }));
  });

  const panelBody = el('div', { className: 'theme-panel__card' }, [
    el('div', { className: 'theme-panel__header' }, [
      el('div', {}, [titleEl, subtitleEl]),
      closeBtn,
    ]),
    el('div', { className: 'theme-panel__section' }, [presetsLabel, presetsGrid]),
    el('div', { className: 'theme-panel__section' }, [customLabel, pickersGrid]),
    el('div', { className: 'theme-panel__actions' }, [copyBtn, resetBtn]),
  ]);

  wrapper.appendChild(panelBody);

  document.addEventListener('keydown', (event: KeyboardEvent) => {
    if (event.key === 'Escape' && store.getState().isThemePanelOpen) {
      store.setState((prev) => ({ ...prev, isThemePanelOpen: false }));
    }
  });

  let lastLocale: Locale | null = null;
  let lastOpen: boolean | null = null;
  let lastPresetId: string | null = null;
  let lastPaletteRef: PaletteColors | null = null;

  function update(state: AppState): void {
    const { locale, isThemePanelOpen, activePresetId, palette } = state;

    if (isThemePanelOpen !== lastOpen) {
      wrapper.classList.toggle('is-open', isThemePanelOpen);
      wrapper.setAttribute('aria-hidden', String(!isThemePanelOpen));
      lastOpen = isThemePanelOpen;
    }

    if (locale !== lastLocale) {
      titleEl.textContent = t(locale, 'themeTitle');
      subtitleEl.textContent = t(locale, 'themeSubtitle');
      closeBtn.setAttribute('aria-label', t(locale, 'themeClose'));
      presetsLabel.textContent = t(locale, 'themePresetsLabel');
      customLabel.textContent = t(locale, 'themeCustomLabel');
      copyBtn.textContent = t(locale, 'themeCopyCss');
      resetBtn.textContent = t(locale, 'themeReset');

      for (const ref of fieldRefs) {
        ref.labelEl.textContent = t(locale, ref.cfg.labelKey);
      }
    }

    if (locale !== lastLocale || activePresetId !== lastPresetId) {
      mountChildren(
        presetsGrid,
        THEME_PRESETS.map((preset) => {
          const isActive = activePresetId === preset.id;
          const swatches = [
            preset.colors.background,
            preset.colors.surface,
            preset.colors.text,
            preset.colors.primary,
            preset.colors.secondary,
          ];

          const btn = el(
            'button',
            {
              className: `theme-preset-btn ${isActive ? 'is-active' : ''}`,
              attrs: { type: 'button', 'aria-pressed': String(isActive) },
            },
            [
              el('span', {
                className: 'theme-preset-btn__name',
                text: pickText(preset.name, locale),
              }),
              el(
                'span',
                { className: 'theme-preset-btn__dots', attrs: { 'aria-hidden': 'true' } },
                swatches.map((hex) => {
                  const dot = el('span', { className: 'theme-dot' });
                  dot.style.backgroundColor = hex;
                  return dot;
                })
              ),
            ]
          );

          btn.addEventListener('click', () => {
            store.setState((prev) => ({
              ...prev,
              activePresetId: preset.id,
              palette: preset.colors,
            }));
          });

          return btn;
        })
      );
    }

    if (palette !== lastPaletteRef) {
      for (const ref of fieldRefs) {
        const value = palette[ref.cfg.key];
        if (ref.inputEl.value.toLowerCase() !== value.toLowerCase()) {
          ref.inputEl.value = value;
        }
        ref.hexEl.textContent = value.toUpperCase();
      }
    }

    lastLocale = locale;
    lastPresetId = activePresetId;
    lastPaletteRef = palette;
  }

  return { element: wrapper, update };
}
