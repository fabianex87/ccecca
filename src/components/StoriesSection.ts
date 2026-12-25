import { STORIES } from '../data/cceccaData';
import { pickText, STORY_CATEGORY_LABELS, t } from '../i18n/translations';
import type { Store } from '../state/store';
import type { AppState, Locale, Story, StoryCategory } from '../types/domain';
import { el, mountChildren } from '../utils/dom';
import type { Component } from './Header';

const STORY_CATEGORIES: readonly (StoryCategory | 'all')[] = [
  'all',
  'agua',
  'costumbres',
  'gastronomia',
  'fiestas',
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? 'C';
  const second = parts[1]?.[0] ?? '';
  return (first + second).toUpperCase();
}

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
    story.quechuaQuote?.text ?? '',
  ]
    .join(' ')
    .toLowerCase();

  return haystack.includes(query);
}

export function createStoriesSection(store: Store<AppState>): Component<AppState> {
  const section = el('section', { className: 'section section--soft', id: 'memoria' });
  const eyebrowEl = el('span', { className: 'section-eyebrow' });
  const headingEl = el('h2', { className: 'section__title' });
  const subtitleEl = el('p', { className: 'section__subtitle' });

  const searchInput = el('input', {
    className: 'search-input',
    attrs: { type: 'search', 'aria-label': 'Buscar relatos' },
  });
  searchInput.addEventListener('input', () => {
    store.setState((prev) => ({ ...prev, storySearchQuery: searchInput.value }));
  });

  const filtersRow = el('div', { className: 'filter-row' });
  const grid = el('div', { className: 'stories-grid' });

  const controls = el('div', { className: 'controls-bar' }, [filtersRow, searchInput]);
  const container = el('div', { className: 'container' }, [
    el('div', { className: 'section-head' }, [eyebrowEl, headingEl, subtitleEl]),
    controls,
    grid,
  ]);
  section.appendChild(container);

  let lastLocale: Locale | null = null;
  let lastCategory: StoryCategory | 'all' | null = null;
  let lastQuery: string | null = null;

  function renderStoryCard(story: Story, locale: Locale): HTMLElement {
    const badges: HTMLElement[] = [
      el('span', {
        className: `badge badge--cat-${story.category}`,
        text: pickText(STORY_CATEGORY_LABELS[story.category], locale),
      }),
    ];

    const quoteEl = story.quechuaQuote
      ? el('blockquote', { className: 'story-quote' }, [
          el('span', { className: 'story-quote__text', text: `“${story.quechuaQuote.text}”` }),
          el('span', {
            className: 'story-quote__trans',
            text: pickText(story.quechuaQuote.translation, locale),
          }),
        ])
      : null;

    return el('article', { className: `story-card story-card--${story.category}` }, [
      el('div', { className: 'card__meta-row' }, badges),
      el('h3', { className: 'story-card__title', text: pickText(story.title, locale) }),
      quoteEl,
      el('p', { className: 'story-card__body', text: pickText(story.body, locale) }),
      el('div', { className: 'story-card__author' }, [
        el('span', { className: 'avatar-dot', text: getInitials(story.narrator) }),
        el('div', { className: 'story-card__author-info' }, [
          el('strong', { text: story.narrator }),
          story.period ? el('span', { className: 'muted', text: story.period }) : null,
        ]),
      ]),
    ]);
  }

  function update(state: AppState): void {
    const localeChanged = state.locale !== lastLocale;
    const filterChanged =
      state.selectedStoryCategory !== lastCategory || state.storySearchQuery !== lastQuery;

    if (!localeChanged && !filterChanged) {
      return;
    }

    const { locale } = state;

    if (localeChanged) {
      eyebrowEl.textContent = `04 · ${t(locale, 'navStories')}`;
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
          className: `filter-pill ${isActive ? 'is-active' : ''}`,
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
    if (filtered.length === 0) {
      mountChildren(grid, [
        el('p', { className: 'empty-state', text: t(locale, 'noStoriesFound') }),
      ]);
    } else {
      mountChildren(
        grid,
        filtered.map((story) => renderStoryCard(story, locale))
      );
    }

    lastLocale = state.locale;
    lastCategory = state.selectedStoryCategory;
    lastQuery = state.storySearchQuery;
  }

  return { element: section, update };
}
