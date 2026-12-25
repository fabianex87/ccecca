import { QUECHUA_TERMS } from '../data/cceccaData';
import { pickText, t } from '../i18n/translations';
import type { Store } from '../state/store';
import type { AppState, Locale } from '../types/domain';
import { el, mountChildren } from '../utils/dom';
import type { Component } from './Header';

export function createQuechuaGlossary(store: Store<AppState>): Component<AppState> {
  const section = el('section', { className: 'section section--dark', id: 'quechua' });
  let lastLocale: Locale | null = null;
  let lastSelectedId: string | null = null;

  function update(state: AppState): void {
    if (state.locale === lastLocale && state.selectedQuechuaId === lastSelectedId) {
      return;
    }
    lastLocale = state.locale;
    lastSelectedId = state.selectedQuechuaId;
    const { locale, selectedQuechuaId } = state;

    const activeTerm =
      QUECHUA_TERMS.find((term) => term.id === selectedQuechuaId) ?? QUECHUA_TERMS[0];

    const selectorGrid = el(
      'div',
      { className: 'quechua-deck' },
      QUECHUA_TERMS.map((term) => {
        const isActive = activeTerm?.id === term.id;
        const btn = el(
          'button',
          {
            className: `quechua-tile ${isActive ? 'is-active' : ''}`,
            attrs: { type: 'button', 'aria-pressed': String(isActive) },
          },
          [
            el('span', { className: 'quechua-tile__word', text: term.word }),
            el('span', { className: 'quechua-tile__pron', text: `/${term.pronunciation}/` }),
          ]
        );
        btn.addEventListener('click', () => {
          store.setState((prev) => ({ ...prev, selectedQuechuaId: term.id }));
        });
        return btn;
      })
    );

    const spotlight = activeTerm
      ? el('div', { className: 'quechua-spotlight' }, [
          el('span', {
            className: 'quechua-spotlight__kicker',
            text: t(locale, 'quechuaSpotlightHint'),
          }),
          el('div', { className: 'quechua-spotlight__word-row' }, [
            el('h3', { className: 'quechua-spotlight__word', text: activeTerm.word }),
            el('span', {
              className: 'quechua-spotlight__pron',
              text: `${t(locale, 'pronunciationLabel')}: /${activeTerm.pronunciation}/`,
            }),
          ]),
          el('p', {
            className: 'quechua-spotlight__meaning',
            text: pickText(activeTerm.meaning, locale),
          }),
          el('p', {
            className: 'quechua-spotlight__context',
            text: pickText(activeTerm.context, locale),
          }),
        ])
      : null;

    const container = el('div', { className: 'container' }, [
      el('div', { className: 'section-head section-head--dark' }, [
        el('span', { className: 'section-eyebrow section-eyebrow--glow', text: '02 · Quechua Chanka' }),
        el('h2', { className: 'section__title', text: t(locale, 'quechuaTitle') }),
        el('p', { className: 'section__subtitle', text: t(locale, 'quechuaSubtitle') }),
      ]),
      el('div', { className: 'quechua-layout' }, [selectorGrid, spotlight]),
    ]);

    mountChildren(section, [container]);
  }

  return { element: section, update };
}
