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
    story.title.qu,
    story.body.es,
    story.body.qu,
    story.narrator,
    story.period ?? '',
    story.quechuaQuote?.text ?? '',
  ]
    .join(' ')
    .toLowerCase();

  return haystack.includes(query);
}

export function createStoriesSection(store: Store<AppState>): Component<AppState> {
  const section = el('section', { className: 'page-view', id: 'costumbres' });
  const kickerEl = el('p', { className: 'page-head__kicker' });
  const headingEl = el('h1', { className: 'page-head__title' });
  const subtitleEl = el('p', { className: 'page-head__subtitle' });

  const searchInput = el('input', {
    className: 'ed-search',
    attrs: { type: 'search', 'aria-label': 'Buscar costumbres' },
  });
  searchInput.addEventListener('input', () => {
    store.setState((prev) => ({ ...prev, storySearchQuery: searchInput.value }));
  });

  const filtersRow = el('div', { className: 'ed-tabs' });
  const toolbar = el('div', { className: 'ed-toolbar' }, [filtersRow, searchInput]);

  const listCountEl = el('span', { className: 'toc-panel__count' });
  const listScroll = el('div', { className: 'toc-list', attrs: { role: 'listbox' } });
  const listColumn = el('aside', { className: 'toc-panel' }, [
    el('div', { className: 'toc-panel__head' }, [listCountEl]),
    listScroll,
  ]);

  const readingColumn = el('div', { className: 'reading-plate-wrap' });
  const spread = el('div', { className: 'editorial-master-detail' }, [listColumn, readingColumn]);

  const container = el('div', { className: 'container' }, [
    el('header', { className: 'page-head' }, [
      el('div', { className: 'page-head__main' }, [kickerEl, headingEl]),
      subtitleEl,
    ]),
    toolbar,
    spread,
  ]);
  section.appendChild(container);

  let lastLocale: Locale | null = null;
  let lastCategory: StoryCategory | 'all' | null = null;
  let lastQuery: string | null = null;
  let lastSelectedId: string | null = null;

  function renderReadingPlate(
    story: Story,
    locale: Locale,
    currentIndex: number,
    filtered: readonly Story[]
  ): HTMLElement {
    const total = filtered.length;
    const prevStory = filtered[(currentIndex - 1 + total) % total];
    const nextStory = filtered[(currentIndex + 1) % total];

    const prevBtn = el('button', {
      className: 'ed-text-btn',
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
      className: 'ed-text-btn',
      attrs: { type: 'button' },
      text: `${t(locale, 'customsNext')} →`,
    });
    nextBtn.disabled = total <= 1;
    nextBtn.addEventListener('click', () => {
      if (nextStory) {
        store.setState((prev) => ({ ...prev, selectedStoryId: nextStory.id }));
      }
    });

    const quoteEl = story.quechuaQuote
      ? el('blockquote', { className: 'ed-quote' }, [
          el('p', { className: 'ed-quote__text', text: `“${story.quechuaQuote.text}”` }),
          el('footer', {
            className: 'ed-quote__trans',
            text: pickText(story.quechuaQuote.translation, locale),
          }),
        ])
      : null;

    const indexLabel = `${String(currentIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

    return el('article', { className: 'reading-plate' }, [
      el('div', { className: 'reading-plate__meta' }, [
        el('span', {
          className: 'reading-plate__cat',
          text: pickText(STORY_CATEGORY_LABELS[story.category], locale),
        }),
        story.period ? el('span', { className: 'reading-plate__period', text: story.period }) : null,
        el('span', { className: 'reading-plate__num', text: indexLabel }),
      ]),
      el('h2', { className: 'reading-plate__title', text: pickText(story.title, locale) }),
      quoteEl,
      el('p', { className: 'reading-plate__body', text: pickText(story.body, locale) }),
      el('footer', { className: 'reading-plate__footer' }, [
        el('div', { className: 'reading-plate__origin' }, [
          el('span', { className: 'reading-plate__origin-label', text: t(locale, 'narratorLabel') }),
          el('strong', { text: story.narrator }),
        ]),
        el('div', { className: 'reading-plate__nav' }, [prevBtn, nextBtn]),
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
      kickerEl.textContent = t(locale, 'navStories');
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
          className: `ed-tab ${isActive ? 'is-active' : ''}`,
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
    listCountEl.textContent = `${filtered.length} ${t(locale, 'customsCountLabel')}`;

    if (filtered.length === 0) {
      mountChildren(listScroll, []);
      mountChildren(readingColumn, [
        el('p', { className: 'ed-empty', text: t(locale, 'noStoriesFound') }),
      ]);
    } else {
      const activeIndex = Math.max(
        0,
        filtered.findIndex((story) => story.id === state.selectedStoryId)
      );
      const activeStory = filtered[activeIndex] ?? filtered[0];

      const listButtons = filtered.map((story, idx) => {
        const isActive = activeStory?.id === story.id;
        const rowNum = String(idx + 1).padStart(2, '0');
        const btn = el(
          'button',
          {
            className: `toc-item ${isActive ? 'is-active' : ''}`,
            attrs: { type: 'button', role: 'option', 'aria-selected': String(isActive) },
          },
          [
            el('span', { className: 'toc-item__num', text: rowNum }),
            el('span', { className: 'toc-item__copy' }, [
              el('strong', { className: 'toc-item__title', text: pickText(story.title, locale) }),
              story.period ? el('span', { className: 'toc-item__period', text: story.period }) : null,
            ]),
          ]
        );
        btn.addEventListener('click', () => {
          store.setState((prev) => ({ ...prev, selectedStoryId: story.id }));
        });
        return btn;
      });

      mountChildren(listScroll, listButtons);

      if (activeStory) {
        mountChildren(readingColumn, [
          renderReadingPlate(activeStory, locale, activeIndex, filtered),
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
