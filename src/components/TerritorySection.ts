import { PLACES } from '../data/cceccaData';
import {
  CAUTION_LABELS,
  PLACE_CATEGORY_LABELS,
  pickText,
  SEASON_LABELS,
  t,
} from '../i18n/translations';
import type { AppState, Locale, Place } from '../types/domain';
import { el, mountChildren } from '../utils/dom';
import { getCautionClassName } from '../utils/format';
import type { Component } from './Header';

export function createTerritorySection(): Component<AppState> {
  const section = el('section', { className: 'section section--light', id: 'territorio' });
  let lastLocale: Locale | null = null;

  function renderPlaceCard(place: Place, locale: Locale, index: number): HTMLElement {
    const isFeatured = index === 0;
    const media = place.imageUrl
      ? el('div', { className: 'bento-card__media' }, [
          el('img', {
            className: 'bento-card__img',
            attrs: {
              src: place.imageUrl,
              alt: place.name,
              loading: 'lazy',
            },
          }),
          el('div', { className: 'bento-card__media-overlay' }),
          el('div', { className: 'bento-card__media-badges' }, [
            el('span', {
              className: 'badge badge--glass',
              text: pickText(PLACE_CATEGORY_LABELS[place.category], locale),
            }),
            el('span', {
              className: `badge ${getCautionClassName(place.caution)}`,
              text: `${t(locale, 'cautionLabel')}: ${pickText(CAUTION_LABELS[place.caution], locale)}`,
            }),
          ]),
        ])
      : null;

    return el('article', { className: `bento-card ${isFeatured ? 'bento-card--featured' : ''}` }, [
      media,
      el('div', { className: 'bento-card__content' }, [
        el('div', { className: 'bento-card__header' }, [
          el('h3', { className: 'bento-card__title', text: place.name }),
          place.quechuaName
            ? el('span', { className: 'quechua-chip', text: place.quechuaName })
            : null,
        ]),
        el('p', { className: 'bento-card__desc', text: pickText(place.description, locale) }),
        el('div', { className: 'bento-card__meta' }, [
          el('div', { className: 'meta-pill' }, [
            el('span', { className: 'meta-pill__label', text: t(locale, 'seasonLabel') }),
            el('strong', { text: pickText(SEASON_LABELS[place.bestSeason], locale) }),
          ]),
          el('div', { className: 'care-box' }, [
            el('span', { className: 'care-box__label', text: t(locale, 'careNoteLabel') }),
            el('p', { className: 'care-box__text', text: pickText(place.careNotes, locale) }),
          ]),
        ]),
      ]),
    ]);
  }

  function update(state: AppState): void {
    if (state.locale === lastLocale) {
      return;
    }
    lastLocale = state.locale;
    const { locale } = state;

    const container = el('div', { className: 'container' }, [
      el('div', { className: 'section-head' }, [
        el('span', { className: 'section-eyebrow', text: '02 · ' + t(locale, 'navTerritory') }),
        el('h2', { className: 'section__title', text: t(locale, 'territoryTitle') }),
        el('p', { className: 'section__subtitle', text: t(locale, 'territorySubtitle') }),
      ]),
      el(
        'div',
        { className: 'bento-grid' },
        PLACES.map((place, index) => renderPlaceCard(place, locale, index))
      ),
    ]);

    mountChildren(section, [container]);
  }

  return { element: section, update };
}
