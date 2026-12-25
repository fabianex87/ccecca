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
import { getCautionClassName } from '../utils/format';
import type { Component } from './Header';

const AUTOPLAY_INTERVAL_MS = 6000;

export function createGalleryCarousel(store: Store<AppState>): Component<AppState> {
  const section = el('section', { className: 'section section--light', id: 'territorio' });

  const eyebrowEl = el('span', { className: 'section-eyebrow' });
  const headingEl = el('h2', { className: 'section__title' });
  const subtitleEl = el('p', { className: 'section__subtitle' });

  const carouselCard = el('div', { className: 'carousel-showcase' });
  const stage = el('div', {
    className: 'carousel-stage',
    attrs: { tabindex: '0', role: 'region', 'aria-roledescription': 'carousel' },
  });
  const detailsPanel = el('div', { className: 'carousel-details' });
  carouselCard.append(stage, detailsPanel);

  const thumbsRow = el('div', { className: 'carousel-thumbs' });

  const container = el('div', { className: 'container' }, [
    el('div', { className: 'section-head' }, [eyebrowEl, headingEl, subtitleEl]),
    carouselCard,
    thumbsRow,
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

  carouselCard.addEventListener('mouseenter', () => {
    isHovered = true;
    syncTimer(false);
  });

  carouselCard.addEventListener('mouseleave', () => {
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
    const changed =
      state.locale !== lastLocale ||
      state.activeGalleryIndex !== lastIndex ||
      state.isGalleryAutoPlaying !== lastAutoPlaying;

    if (!changed) {
      return;
    }

    const { locale, activeGalleryIndex, isGalleryAutoPlaying } = state;
    const total = PLACES.length;
    const safeIndex = total > 0 ? ((activeGalleryIndex % total) + total) % total : 0;
    const currentPlace = PLACES[safeIndex];

    if (state.locale !== lastLocale) {
      eyebrowEl.textContent = `01 · ${t(locale, 'navTerritory')}`;
      headingEl.textContent = t(locale, 'territoryTitle');
      subtitleEl.textContent = t(locale, 'territorySubtitle');
    }

    if (currentPlace) {
      const counterText = `${String(safeIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
      const placeTitle = pickText(currentPlace.name, locale);

      const prevBtn = el('button', {
        className: 'carousel-arrow carousel-arrow--prev',
        attrs: { type: 'button', 'aria-label': t(locale, 'galleryPrev') },
        text: '‹',
      });
      prevBtn.addEventListener('click', () => step(-1));

      const nextBtn = el('button', {
        className: 'carousel-arrow carousel-arrow--next',
        attrs: { type: 'button', 'aria-label': t(locale, 'galleryNext') },
        text: '›',
      });
      nextBtn.addEventListener('click', () => step(1));

      const playPauseBtn = el('button', {
        className: 'carousel-control-pill',
        attrs: { type: 'button', 'aria-pressed': String(isGalleryAutoPlaying) },
        text: isGalleryAutoPlaying
          ? `❚❚ ${t(locale, 'galleryPause')}`
          : `▶ ${t(locale, 'galleryPlay')}`,
      });
      playPauseBtn.addEventListener('click', toggleAutoPlay);

      mountChildren(stage, [
        el('img', {
          className: 'carousel-stage__img',
          attrs: {
            src: currentPlace.imageUrl,
            alt: placeTitle,
          },
        }),
        el('div', { className: 'carousel-stage__scrim' }),
        el('div', { className: 'carousel-stage__top' }, [
          el('div', { className: 'carousel-stage__badges' }, [
            el('span', {
              className: 'badge badge--glass',
              text: pickText(PLACE_CATEGORY_LABELS[currentPlace.category], locale),
            }),
            el('span', {
              className: `badge ${getCautionClassName(currentPlace.caution)}`,
              text: `${t(locale, 'cautionLabel')}: ${pickText(CAUTION_LABELS[currentPlace.caution], locale)}`,
            }),
          ]),
          el('div', { className: 'carousel-stage__top-right' }, [
            el('span', { className: 'carousel-counter', text: counterText }),
            playPauseBtn,
          ]),
        ]),
        prevBtn,
        nextBtn,
      ]);

      mountChildren(detailsPanel, [
        el('div', { className: 'carousel-details__main' }, [
          el('div', { className: 'carousel-details__title-row' }, [
            el('h3', { className: 'carousel-details__title', text: placeTitle }),
            currentPlace.quechuaName
              ? el('span', { className: 'quechua-chip', text: currentPlace.quechuaName })
              : null,
          ]),
          el('p', {
            className: 'carousel-details__desc',
            text: pickText(currentPlace.description, locale),
          }),
        ]),
        el('div', { className: 'carousel-details__meta' }, [
          el('div', { className: 'meta-pill' }, [
            el('span', { className: 'meta-pill__label', text: t(locale, 'seasonLabel') }),
            el('strong', { text: pickText(SEASON_LABELS[currentPlace.bestSeason], locale) }),
          ]),
          el('div', { className: 'care-box' }, [
            el('span', { className: 'care-box__label', text: t(locale, 'careNoteLabel') }),
            el('p', {
              className: 'care-box__text',
              text: pickText(currentPlace.careNotes, locale),
            }),
          ]),
        ]),
      ]);
    }

    const thumbs = PLACES.map((place, index) => {
      const isActive = index === safeIndex;
      const thumbTitle = pickText(place.name, locale);
      const thumbBtn = el(
        'button',
        {
          className: `carousel-thumb ${isActive ? 'is-active' : ''}`,
          attrs: {
            type: 'button',
            'aria-label': thumbTitle,
            'aria-current': String(isActive),
          },
        },
        [
          el('img', {
            className: 'carousel-thumb__img',
            attrs: { src: place.imageUrl, alt: thumbTitle, loading: 'lazy' },
          }),
          el('span', { className: 'carousel-thumb__label', text: place.location }),
        ]
      );
      thumbBtn.addEventListener('click', () => goTo(index));
      return thumbBtn;
    });

    mountChildren(thumbsRow, thumbs);

    if (state.isGalleryAutoPlaying !== lastAutoPlaying) {
      syncTimer(isGalleryAutoPlaying);
    }

    lastLocale = locale;
    lastIndex = activeGalleryIndex;
    lastAutoPlaying = isGalleryAutoPlaying;
  }

  return { element: section, update };
}
