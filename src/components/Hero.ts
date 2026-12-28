import { t, type TranslationKey } from '../i18n/translations';
import type { Store } from '../state/store';
import type { AppState, Locale, PageId } from '../types/domain';
import { el, mountChildren } from '../utils/dom';
import { navigateToPage } from '../utils/router';
import type { Component } from './Header';

interface CoverChapter {
  readonly num: string;
  readonly pageId: PageId;
  readonly labelKey: TranslationKey;
  readonly descKey: TranslationKey;
}

const COVER_CHAPTERS: readonly CoverChapter[] = [
  { num: 'I', pageId: 'lugares', labelKey: 'navTerritory', descKey: 'heroCardPlaces' },
  { num: 'II', pageId: 'costumbres', labelKey: 'navStories', descKey: 'heroCardCustoms' },
  { num: 'III', pageId: 'calendario', labelKey: 'navCalendar', descKey: 'heroCardCalendar' },
  { num: 'IV', pageId: 'quechua', labelKey: 'navQuechua', descKey: 'heroCardQuechua' },
];

export function createHero(store: Store<AppState>): Component<AppState> {
  const section = el('section', { className: 'page-view cover-view', id: 'inicio' });
  let lastLocale: Locale | null = null;

  const openPage = (pageId: PageId): void => {
    navigateToPage({ pageId });
    store.setState((prev) => ({ ...prev, activePage: pageId }));
  };

  function update(state: AppState): void {
    if (state.locale === lastLocale) {
      return;
    }
    lastLocale = state.locale;
    const { locale } = state;

    const primaryCta = el('a', {
      className: 'ed-btn ed-btn--primary',
      attrs: { href: '#costumbres' },
      text: t(locale, 'heroPrimaryCta'),
    });
    primaryCta.addEventListener('click', (event: MouseEvent) => {
      event.preventDefault();
      openPage('costumbres');
    });

    const secondaryCta = el('a', {
      className: 'ed-btn ed-btn--outline',
      attrs: { href: '#calendario' },
      text: t(locale, 'heroSecondaryCta'),
    });
    secondaryCta.addEventListener('click', (event: MouseEvent) => {
      event.preventDefault();
      openPage('calendario');
    });

    const chapterStrip = el(
      'nav',
      { className: 'cover-index', attrs: { 'aria-label': 'Capítulos' } },
      COVER_CHAPTERS.map((chapter) => {
        const link = el('a', { className: 'cover-index__item', attrs: { href: `#${chapter.pageId}` } }, [
          el('span', { className: 'cover-index__meta' }, [
            el('span', { className: 'cover-index__num', text: chapter.num }),
            el('span', { className: 'cover-index__label', text: t(locale, chapter.labelKey) }),
          ]),
          el('span', { className: 'cover-index__desc', text: t(locale, chapter.descKey) }),
        ]);
        link.addEventListener('click', (event: MouseEvent) => {
          event.preventDefault();
          openPage(chapter.pageId);
        });
        return link;
      })
    );

    const coverHero = el('div', { className: 'cover-spread' }, [
      el('div', { className: 'cover-spread__copy' }, [
        el('p', { className: 'page-head__kicker', text: t(locale, 'heroKicker') }),
        el('h1', { className: 'cover-spread__title', text: t(locale, 'heroTitle') }),
        el('p', { className: 'cover-spread__lead', text: t(locale, 'heroLead') }),
        el('div', { className: 'cover-spread__actions' }, [primaryCta, secondaryCta]),
      ]),
      el('figure', { className: 'cover-spread__figure' }, [
        el('img', {
          className: 'cover-spread__img',
          attrs: {
            src: '/images/hero-ccecca.jpg',
            alt: 'Valle del Sondondo, Ccecca, Ayacucho',
            loading: 'eager',
          },
        }),
      ]),
    ]);

    const content = el('div', { className: 'container' }, [coverHero, chapterStrip]);
    mountChildren(section, [content]);
  }

  return { element: section, update };
}
