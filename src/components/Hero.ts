import { t, type TranslationKey } from '../i18n/translations';
import type { AppState, Locale } from '../types/domain';
import { el, mountChildren } from '../utils/dom';
import type { Component } from './Header';

interface HeroQuickLink {
  readonly href: string;
  readonly tagKey: TranslationKey;
  readonly titleKey: TranslationKey;
}

const HERO_LINKS: readonly HeroQuickLink[] = [
  { href: '#territorio', tagKey: 'navTerritory', titleKey: 'heroCardPlaces' },
  { href: '#memoria', tagKey: 'navStories', titleKey: 'heroCardCustoms' },
  { href: '#calendario', tagKey: 'navCalendar', titleKey: 'heroCardCalendar' },
  { href: '#quechua', tagKey: 'navQuechua', titleKey: 'heroCardQuechua' },
];

export function createHero(): Component<AppState> {
  const section = el('section', { className: 'hero', id: 'top' });
  let lastLocale: Locale | null = null;

  function update(state: AppState): void {
    if (state.locale === lastLocale) {
      return;
    }
    lastLocale = state.locale;
    const { locale } = state;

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
            attrs: { href: '#memoria' },
            text: t(locale, 'heroPrimaryCta'),
          }),
          el('a', {
            className: 'btn btn--glass btn--lg',
            attrs: { href: '#calendario' },
            text: t(locale, 'heroSecondaryCta'),
          }),
        ]),
      ]),
      el(
        'nav',
        { className: 'hero__links', attrs: { 'aria-label': 'Explorar secciones' } },
        HERO_LINKS.map((item) =>
          el('a', { className: 'hero-link', attrs: { href: item.href } }, [
            el('span', { className: 'hero-link__tag', text: t(locale, item.tagKey) }),
            el('span', { className: 'hero-link__row' }, [
              el('strong', { className: 'hero-link__title', text: t(locale, item.titleKey) }),
              el('span', { className: 'hero-link__arrow', attrs: { 'aria-hidden': 'true' }, text: '→' }),
            ]),
          ])
        )
      ),
    ]);

    mountChildren(section, [backdrop, content]);
  }

  return { element: section, update };
}
