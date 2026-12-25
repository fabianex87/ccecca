import { STORIES } from '../data/cceccaData';
import { pickText, STORY_CATEGORY_LABELS, t } from '../i18n/translations';
import type { Store } from '../state/store';
import type { AppState, Locale, Story, StoryCategory } from '../types/domain';
import { el, mountChildren } from '../utils/dom';
import type { Component } from './Header';

const STORY_CATEGORIES: readonly (StoryCategory | 'all')[] = [
  'all',
  'fiestas',
  'danzas',
  'costumbres',
  'agua',
  'gastronomia',
];

function matchesStory(story: Story, state: AppState): boolean {
  if (
    state.selectedStoryCategory !== 'all' &&
    story.category !== state.selectedStoryCategory
  ) {
    return false;
  }

  const query = state.storySearchQuery.trim().toLowerCase();
  if (query.length === 0) {
    return true;
  }

  const haystack = [
    story.title.es,
    story.title.it,
    story.body.es,
    story.body.it,
    story.narrator,
    story.period ?? '',
    story.quechuaQuote?.text ?? '',
  ]
    .join(' ')
    .toLowerCase();

  return haystack.includes(query);
}

export function createStoriesSection(store: Store<AppState>): Component<AppState> {
  const section = el('section', { className: 'section section--terracotta', id: 'memoria' });
  const eyebrowEl = el('span', { className: 'section-eyebrow section-eyebrow--warm' });
  const headingEl = el('h2', { className: 'section__title' });
  const subtitleEl = el('p', { className: 'section__subtitle' });

  const searchInput = el('input', {
    className: 'search-input search-input--warm',
    attrs: { type: 'search', 'aria-label': 'Buscar costumbres' },
  });
  searchInput.addEventListener('input', () => {
    store.setState((prev) => ({ ...prev, storySearchQuery: searchInput.value }));
  });

  const filtersRow = el('div', { className: 'filter-row' });
  const controls = el('div', { className: 'controls-bar' }, [filtersRow, searchInput]);

  const listHeaderCount = el('span', { className: 'customs-list__count' });
  const listScroll = el('div', {
    className: 'customs-list__items',
    attrs: { role: 'listbox' },
  });
  const listColumn = el('div', { className: 'customs-list' }, [
    el('div', { className: 'customs-list__head' }, [listHeaderCount]),
    listScroll,
  ]);

  const detailColumn = el('div', { className: 'customs-detail-wrap' });
  const masterDetail = el('div', { className: 'customs-layout' }, [listColumn, detailColumn]);

  const container = el('div', { className: 'container' }, [
    el('div', { className: 'section-head section-head--warm' }, [eyebrowEl, headingEl, subtitleEl]),
    controls,
    masterDetail,
  ]);
  section.appendChild(container);

  let lastLocale: Locale | null = null;
  let lastCategory: StoryCategory | 'all' | null = null;
  let lastQuery: string | null = null;
  let lastSelectedId: string | null = null;

  function renderDetailCard(
    story: Story,
    locale: Locale,
    currentIndex: number,
    filtered: readonly Story[]
  ): HTMLElement {
    const quoteEl = story.quechuaQuote
      ? el('blockquote', { className: 'customs-quote' }, [
          el('span', { className: 'customs-quote__text', text: `“${story.quechuaQuote.text}”` }),
          el('span', {
            className: 'customs-quote__trans',
            text: pickText(story.quechuaQuote.translation, locale),
          }),
        ])
      : null;

    const total = filtered.length;
    const prevStory = filtered[(currentIndex - 1 + total) % total];
    const nextStory = filtered[(currentIndex + 1) % total];

    const prevBtn = el('button', {
      className: 'btn btn--warm-ghost',
      attrs: { type: 'button' },
      text: `← ${t(locale, 'customsPrev')}`,
    });
    prevBtn.disabled = total <= 1;
    prevBtn.addEventListener('click', () => {
      if (prevStory) {
        store.setState((prev) => ({ ...prev, selectedStoryId: prevStory.id }));
      }
    });

    const nextBtn = el('button', {
      className: 'btn btn--warm-ghost',
      attrs: { type: 'button' },
      text: `${t(locale, 'customsNext')} →`,
    });
    nextBtn.disabled = total <= 1;
    nextBtn.addEventListener('click', () => {
      if (nextStory) {
        store.setState((prev) => ({ ...prev, selectedStoryId: nextStory.id }));
      }
    });

    const positionText = `${String(currentIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

    return el('article', { className: `customs-detail customs-detail--${story.category}` }, [
      el('div', { className: 'customs-detail__top' }, [
        el('div', { className: 'card__meta-row' }, [
          el('span', {
            className: `warm-tag warm-tag--${story.category}`,
            text: pickText(STORY_CATEGORY_LABELS[story.category], locale),
          }),
          story.period
            ? el('span', { className: 'warm-period-pill', text: story.period })
            : null,
        ]),
        el('span', { className: 'customs-detail__counter', text: positionText }),
      ]),
      el('h3', { className: 'customs-detail__title', text: pickText(story.title, locale) }),
      quoteEl,
      el('p', { className: 'customs-detail__body', text: pickText(story.body, locale) }),
      el('div', { className: 'customs-detail__footer' }, [
        el('div', { className: 'customs-detail__origin' }, [
          el('span', { className: 'customs-detail__origin-label', text: t(locale, 'narratorLabel') }),
          el('strong', { text: story.narrator }),
        ]),
        el('div', { className: 'customs-detail__nav' }, [prevBtn, nextBtn]),
      ]),
    ]);
  }

  function update(state: AppState): void {
    const localeChanged = state.locale !== lastLocale;
    const filterChanged =
      state.selectedStoryCategory !== lastCategory || state.storySearchQuery !== lastQuery;
    const selectionChanged = state.selectedStoryId !== lastSelectedId;

    if (!localeChanged && !filterChanged && !selectionChanged) {
      return;
    }

    const { locale } = state;

    if (localeChanged) {
      eyebrowEl.textContent = `03 · ${t(locale, 'navStories')}`;
      headingEl.textContent = t(locale, 'storiesTitle');
      subtitleEl.textContent = t(locale, 'storiesSubtitle');
      searchInput.placeholder = t(locale, 'searchPlaceholder');
    }

    if (localeChanged || state.selectedStoryCategory !== lastCategory) {
      const buttons = STORY_CATEGORIES.map((category) => {
        const label =
          category === 'all'
            ? t(locale, 'filterAll')
            : pickText(STORY_CATEGORY_LABELS[category], locale);
        const isActive = state.selectedStoryCategory === category;

        const button = el('button', {
          className: `filter-pill filter-pill--warm ${isActive ? 'is-active' : ''}`,
          attrs: { type: 'button', 'aria-pressed': String(isActive) },
          text: label,
        });

        button.addEventListener('click', () => {
          store.setState((prev) => ({ ...prev, selectedStoryCategory: category }));
        });
        return button;
      });
      mountChildren(filtersRow, buttons);
    }

    const filtered = STORIES.filter((story) => matchesStory(story, state));
    listHeaderCount.textContent = `${filtered.length} ${t(locale, 'customsCountLabel')}`;

    if (filtered.length === 0) {
      mountChildren(listScroll, []);
      mountChildren(detailColumn, [
        el('p', { className: 'empty-state empty-state--warm', text: t(locale, 'noStoriesFound') }),
      ]);
    } else {
      const activeIndex = Math.max(
        0,
        filtered.findIndex((story) => story.id === state.selectedStoryId)
      );
      const activeStory = filtered[activeIndex] ?? filtered[0];

      const listButtons = filtered.map((story) => {
        const isActive = activeStory?.id === story.id;
        const itemBtn = el(
          'button',
          {
            className: `customs-item ${isActive ? 'is-active' : ''}`,
            attrs: {
              type: 'button',
              role: 'option',
              'aria-selected': String(isActive),
            },
          },
          [
            el('span', { className: `customs-item__dot customs-item__dot--${story.category}` }),
            el('span', { className: 'customs-item__text' }, [
              el('strong', { className: 'customs-item__title', text: pickText(story.title, locale) }),
              story.period
                ? el('span', { className: 'customs-item__period', text: story.period })
                : null,
            ]),
            el('span', { className: 'customs-item__chevron', attrs: { 'aria-hidden': 'true' }, text: '›' }),
          ]
        );

        itemBtn.addEventListener('click', () => {
          store.setState((prev) => ({ ...prev, selectedStoryId: story.id }));
        });

        return itemBtn;
      });

      mountChildren(listScroll, listButtons);

      if (activeStory) {
        mountChildren(detailColumn, [
          renderDetailCard(activeStory, locale, activeIndex, filtered),
        ]);
      }
    }

    lastLocale = state.locale;
    lastCategory = state.selectedStoryCategory;
    lastQuery = state.storySearchQuery;
    lastSelectedId = state.selectedStoryId;
  }

  return { element: section, update };
}
