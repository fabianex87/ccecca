import { GALLERY_PHOTOS, PLACES, QUECHUA_TERMS, STORIES } from '../data/cceccaData';
import { t } from '../i18n/translations';
import type { AppState, Locale } from '../types/domain';
import { el, mountChildren } from '../utils/dom';
import type { Component } from './Header';

export function createHero(): Component<AppState> {
  const section = el('section', { className: 'hero', id: 'top' });
  let lastLocale: Locale | null = null;
  let lastSubmissionsCount = -1;

  function update(state: AppState): void {
    const submissionsCount = state.communitySubmissions.length;
    if (state.locale === lastLocale && submissionsCount === lastSubmissionsCount) {
      return;
    }
    lastLocale = state.locale;
    lastSubmissionsCount = submissionsCount;

    const { locale } = state;
    const totalStories = STORIES.length + submissionsCount;

    const stats = [
      { value: String(GALLERY_PHOTOS.length), label: t(locale, 'statPhotos') },
      { value: String(PLACES.length), label: t(locale, 'statPlaces') },
      { value: String(QUECHUA_TERMS.length), label: t(locale, 'statQuechua') },
      { value: String(totalStories), label: t(locale, 'statStories') },
    ];

    const backdrop = el('div', { className: 'hero__media', attrs: { 'aria-hidden': 'true' } }, [
      el('img', {
        className: 'hero__img',
        attrs: {
          src: '/images/hero-ccecca.jpg',
          alt: '',
          loading: 'eager',
        },
      }),
      el('div', { className: 'hero__scrim' }),
    ]);

    const content = el('div', { className: 'container hero__inner' }, [
      el('div', { className: 'hero__copy' }, [
        el('span', { className: 'hero__pill' }, [
          el('span', { className: 'hero__pill-dot', attrs: { 'aria-hidden': 'true' } }),
          t(locale, 'heroKicker'),
        ]),
        el('h1', { className: 'hero__title', text: t(locale, 'heroTitle') }),
        el('p', { className: 'hero__lead', text: t(locale, 'heroLead') }),
        el('div', { className: 'hero__actions' }, [
          el('a', {
            className: 'btn btn--primary btn--lg',
            attrs: { href: '#galeria' },
            text: t(locale, 'heroPrimaryCta'),
          }),
          el('a', {
            className: 'btn btn--glass btn--lg',
            attrs: { href: '#aportar' },
            text: t(locale, 'heroSecondaryCta'),
          }),
        ]),
      ]),
      el(
        'div',
        { className: 'hero__stats' },
        stats.map((stat) =>
          el('div', { className: 'hero-stat' }, [
            el('span', { className: 'hero-stat__value', text: stat.value }),
            el('span', { className: 'hero-stat__label', text: stat.label }),
          ])
        )
      ),
    ]);

    mountChildren(section, [backdrop, content]);
  }

  return { element: section, update };
}
