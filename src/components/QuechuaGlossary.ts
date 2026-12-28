import { QUECHUA_TERMS } from '../data/cceccaData';
import { pickText, t } from '../i18n/translations';
import type { Store } from '../state/store';
import type { AppState, Locale } from '../types/domain';
import { el, mountChildren } from '../utils/dom';
import type { Component } from './Header';

export function createQuechuaGlossary(store: Store<AppState>): Component<AppState> {
  const section = el('section', { className: 'page-view', id: 'quechua' });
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

    const wordList = el(
      'div',
      { className: 'lexicon-list', attrs: { role: 'listbox' } },
      QUECHUA_TERMS.map((term, idx) => {
        const isActive = activeTerm?.id === term.id;
        const btn = el(
          'button',
          {
            className: `lexicon-item ${isActive ? 'is-active' : ''}`,
            attrs: { type: 'button', role: 'option', 'aria-selected': String(isActive) },
          },
          [
            el('span', { className: 'lexicon-item__num', text: String(idx + 1).padStart(2, '0') }),
            el('span', { className: 'lexicon-item__word', text: term.word }),
            el('span', { className: 'lexicon-item__pron', text: `/${term.pronunciation}/` }),
          ]
        );
        btn.addEventListener('click', () => {
          store.setState((prev) => ({ ...prev, selectedQuechuaId: term.id }));
        });
        return btn;
      })
    );

    const wordPlate = activeTerm
      ? el('article', { className: 'lexicon-plate' }, [
          el('p', { className: 'lexicon-plate__kicker', text: t(locale, 'quechuaSpotlightHint') }),
          el('h2', { className: 'lexicon-plate__word', text: activeTerm.word }),
          el('p', {
            className: 'lexicon-plate__pron',
            text: `${t(locale, 'pronunciationLabel')}: /${activeTerm.pronunciation}/`,
          }),
          el('p', {
            className: 'lexicon-plate__meaning',
            text: pickText(activeTerm.meaning, locale),
          }),
          el('p', {
            className: 'lexicon-plate__context',
            text: pickText(activeTerm.context, locale),
          }),
        ])
      : null;

    const container = el('div', { className: 'container' }, [
      el('header', { className: 'page-head' }, [
        el('div', { className: 'page-head__main' }, [
          el('p', { className: 'page-head__kicker', text: 'Runasimi · Ayacucho' }),
          el('h1', { className: 'page-head__title', text: t(locale, 'quechuaTitle') }),
        ]),
        el('p', { className: 'page-head__subtitle', text: t(locale, 'quechuaSubtitle') }),
      ]),
      el('div', { className: 'lexicon-spread' }, [wordList, wordPlate]),
    ]);

    mountChildren(section, [container]);
  }

  return { element: section, update };
}
