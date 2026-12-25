import { GALLERY_PHOTOS } from '../data/cceccaData';
import { pickText, t } from '../i18n/translations';
import type { Store } from '../state/store';
import type { AppState, Locale } from '../types/domain';
import { el, mountChildren } from '../utils/dom';
import type { Component } from './Header';

const AUTOPLAY_INTERVAL_MS = 5500;

export function createGalleryCarousel(store: Store<AppState>): Component<AppState> {
  const section = el('section', { className: 'section section--dark-soft', id: 'galeria' });

  const eyebrowEl = el('span', { className: 'section-eyebrow section-eyebrow--glow' });
  const headingEl = el('h2', { className: 'section__title' });
  const subtitleEl = el('p', { className: 'section__subtitle' });

  const stage = el('div', {
    className: 'carousel-stage',
    attrs: { tabindex: '0', role: 'region', 'aria-roledescription': 'carousel' },
  });
  const thumbsRow = el('div', { className: 'carousel-thumbs' });

  const container = el('div', { className: 'container' }, [
    el('div', { className: 'section-head section-head--dark' }, [eyebrowEl, headingEl, subtitleEl]),
    stage,
    thumbsRow,
  ]);
  section.appendChild(container);

  let isHovered = false;
  let timerId: number | null = null;

  const goTo = (nextIndex: number): void => {
    const total = GALLERY_PHOTOS.length;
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
    if (shouldRun && !isHovered && GALLERY_PHOTOS.length > 1) {
      timerId = window.setInterval(() => step(1), AUTOPLAY_INTERVAL_MS);
    }
  };

  stage.addEventListener('mouseenter', () => {
    isHovered = true;
    syncTimer(false);
  });

  stage.addEventListener('mouseleave', () => {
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
    const total = GALLERY_PHOTOS.length;
    const safeIndex = total > 0 ? ((activeGalleryIndex % total) + total) % total : 0;
    const currentPhoto = GALLERY_PHOTOS[safeIndex];

    if (state.locale !== lastLocale) {
      eyebrowEl.textContent = `01 · ${t(locale, 'navGallery')}`;
      headingEl.textContent = t(locale, 'galleryTitle');
      subtitleEl.textContent = t(locale, 'gallerySubtitle');
    }

    if (currentPhoto) {
      const counterText = `${String(safeIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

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
        text: isGalleryAutoPlaying ? `❚❚ ${t(locale, 'galleryPause')}` : `▶ ${t(locale, 'galleryPlay')}`,
      });
      playPauseBtn.addEventListener('click', toggleAutoPlay);

      mountChildren(stage, [
        el('img', {
          className: 'carousel-stage__img',
          attrs: {
            src: currentPhoto.imageUrl,
            alt: pickText(currentPhoto.title, locale),
          },
        }),
        el('div', { className: 'carousel-stage__scrim' }),
        el('div', { className: 'carousel-stage__top' }, [
          el('span', { className: 'carousel-badge', text: currentPhoto.location }),
          el('div', { className: 'carousel-stage__top-right' }, [
            el('span', { className: 'carousel-counter', text: counterText }),
            playPauseBtn,
          ]),
        ]),
        prevBtn,
        nextBtn,
        el('div', { className: 'carousel-stage__caption' }, [
          el('h3', {
            className: 'carousel-stage__title',
            text: pickText(currentPhoto.title, locale),
          }),
          el('p', {
            className: 'carousel-stage__desc',
            text: pickText(currentPhoto.caption, locale),
          }),
        ]),
      ]);
    }

    const thumbs = GALLERY_PHOTOS.map((photo, index) => {
      const isActive = index === safeIndex;
      const thumbBtn = el(
        'button',
        {
          className: `carousel-thumb ${isActive ? 'is-active' : ''}`,
          attrs: {
            type: 'button',
            'aria-label': pickText(photo.title, locale),
            'aria-current': String(isActive),
          },
        },
        [
          el('img', {
            className: 'carousel-thumb__img',
            attrs: { src: photo.imageUrl, alt: pickText(photo.title, locale), loading: 'lazy' },
          }),
          el('span', { className: 'carousel-thumb__label', text: photo.location }),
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
