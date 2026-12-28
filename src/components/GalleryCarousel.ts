import { PLACES } from '../data/cceccaData';
import {
  CAUTION_LABELS,
  PLACE_CATEGORY_LABELS,
  pickText,
  SEASON_LABELS,
  t,
} from '../i18n/translations';
import type { Store } from '../state/store';
import type { AppState, Locale } from '../types/domain';
import { el, mountChildren } from '../utils/dom';
import type { Component } from './Header';

const AUTOPLAY_INTERVAL_MS = 6500;

export function createGalleryCarousel(store: Store<AppState>): Component<AppState> {
  const section = el('section', { className: 'page-view', id: 'lugares' });

  const kickerEl = el('p', { className: 'page-head__kicker' });
  const headingEl = el('h1', { className: 'page-head__title' });
  const subtitleEl = el('p', { className: 'page-head__subtitle' });

  const spread = el('div', { className: 'monograph-spread' });
  const stage = el('div', {
    className: 'monograph-stage',
    attrs: { tabindex: '0', role: 'region', 'aria-roledescription': 'carousel' },
  });
  const plate = el('div', { className: 'monograph-plate' });
  spread.append(stage, plate);

  const filmstrip = el('div', { className: 'filmstrip' });

  const container = el('div', { className: 'container' }, [
    el('header', { className: 'page-head' }, [
      el('div', { className: 'page-head__main' }, [kickerEl, headingEl]),
      subtitleEl,
    ]),
    spread,
    filmstrip,
  ]);
  section.appendChild(container);

  let isHovered = false;
  let timerId: number | null = null;

  const goTo = (nextIndex: number): void => {
    const total = PLACES.length;
    if (total === 0) {
      return;
    }
    const normalized = ((nextIndex % total) + total) % total;
    store.setState((prev) => ({ ...prev, activeGalleryIndex: normalized }));
  };

  const step = (delta: number): void => {
    goTo(store.getState().activeGalleryIndex + delta);
  };

  const toggleAutoPlay = (): void => {
    store.setState((prev) => ({
      ...prev,
      isGalleryAutoPlaying: !prev.isGalleryAutoPlaying,
    }));
  };

  const syncTimer = (shouldRun: boolean): void => {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
    if (shouldRun && !isHovered && PLACES.length > 1) {
      timerId = window.setInterval(() => step(1), AUTOPLAY_INTERVAL_MS);
    }
  };

  spread.addEventListener('mouseenter', () => {
    isHovered = true;
    syncTimer(false);
  });

  spread.addEventListener('mouseleave', () => {
    isHovered = false;
    syncTimer(store.getState().isGalleryAutoPlaying);
  });

  stage.addEventListener('keydown', (event: KeyboardEvent) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      step(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      step(-1);
    }
  });

  let lastLocale: Locale | null = null;
  let lastIndex = -1;
  let lastAutoPlaying: boolean | null = null;

  function update(state: AppState): void {
    const isVisible = state.activePage === 'lugares';
    if (!isVisible) {
      syncTimer(false);
      return;
    }

    const changed =
      state.locale !== lastLocale ||
      state.activeGalleryIndex !== lastIndex ||
      state.isGalleryAutoPlaying !== lastAutoPlaying;

    if (!changed) {
      syncTimer(state.isGalleryAutoPlaying);
      return;
    }

    const { locale, activeGalleryIndex, isGalleryAutoPlaying } = state;
    const total = PLACES.length;
    const safeIndex = total > 0 ? ((activeGalleryIndex % total) + total) % total : 0;
    const currentPlace = PLACES[safeIndex];

    if (state.locale !== lastLocale) {
      kickerEl.textContent = t(locale, 'brandSubtitle');
      headingEl.textContent = t(locale, 'territoryTitle');
      subtitleEl.textContent = t(locale, 'territorySubtitle');
    }

    if (currentPlace) {
      const counterText = `${String(safeIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
      const placeTitle = pickText(currentPlace.name, locale);

      const prevBtn = el('button', {
        className: 'monograph-nav__btn',
        attrs: { type: 'button', 'aria-label': t(locale, 'galleryPrev') },
        text: '←',
      });
      prevBtn.addEventListener('click', () => step(-1));

      const nextBtn = el('button', {
        className: 'monograph-nav__btn',
        attrs: { type: 'button', 'aria-label': t(locale, 'galleryNext') },
        text: '→',
      });
      nextBtn.addEventListener('click', () => step(1));

      const playPauseBtn = el('button', {
        className: 'monograph-nav__toggle',
        attrs: { type: 'button', 'aria-pressed': String(isGalleryAutoPlaying) },
        text: isGalleryAutoPlaying ? t(locale, 'galleryPause') : t(locale, 'galleryPlay'),
      });
      playPauseBtn.addEventListener('click', toggleAutoPlay);

      mountChildren(stage, [
        el('img', {
          className: 'monograph-stage__img',
          attrs: { src: currentPlace.imageUrl, alt: placeTitle },
        }),
        el('div', { className: 'monograph-nav' }, [
          el('span', { className: 'monograph-nav__counter', text: counterText }),
          el('div', { className: 'monograph-nav__controls' }, [playPauseBtn, prevBtn, nextBtn]),
        ]),
      ]);

      mountChildren(plate, [
        el('div', { className: 'monograph-plate__eyebrow' }, [
          el('span', { text: pickText(PLACE_CATEGORY_LABELS[currentPlace.category], locale) }),
          currentPlace.quechuaName
            ? el('span', { className: 'monograph-plate__quechua', text: `· ${currentPlace.quechuaName}` })
            : null,
        ]),
        el('h2', { className: 'monograph-plate__title', text: placeTitle }),
        el('p', { className: 'monograph-plate__desc', text: pickText(currentPlace.description, locale) }),
        el('dl', { className: 'editorial-specs' }, [
          el('div', { className: 'editorial-specs__row' }, [
            el('dt', { text: t(locale, 'seasonLabel') }),
            el('dd', { text: pickText(SEASON_LABELS[currentPlace.bestSeason], locale) }),
          ]),
          el('div', { className: 'editorial-specs__row' }, [
            el('dt', { text: t(locale, 'cautionLabel') }),
            el('dd', { text: pickText(CAUTION_LABELS[currentPlace.caution], locale) }),
          ]),
          el('div', { className: 'editorial-specs__row editorial-specs__row--stack' }, [
            el('dt', { text: t(locale, 'careNoteLabel') }),
            el('dd', { text: pickText(currentPlace.careNotes, locale) }),
          ]),
        ]),
      ]);
    }

    const thumbs = PLACES.map((place, index) => {
      const isActive = index === safeIndex;
      const thumbTitle = pickText(place.name, locale);
      const btn = el(
        'button',
        {
          className: `filmstrip__item ${isActive ? 'is-active' : ''}`,
          attrs: { type: 'button', 'aria-current': String(isActive) },
        },
        [
          el('div', { className: 'filmstrip__frame' }, [
            el('img', {
              className: 'filmstrip__img',
              attrs: { src: place.imageUrl, alt: thumbTitle, loading: 'lazy' },
            }),
          ]),
          el('span', { className: 'filmstrip__caption', text: place.location }),
        ]
      );
      btn.addEventListener('click', () => goTo(index));
      return btn;
    });

    mountChildren(filmstrip, thumbs);
    syncTimer(isGalleryAutoPlaying);

    lastLocale = locale;
    lastIndex = activeGalleryIndex;
    lastAutoPlaying = isGalleryAutoPlaying;
  }

  return { element: section, update };
}
