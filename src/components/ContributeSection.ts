import { pickText, STORY_CATEGORY_LABELS, t } from '../i18n/translations';
import type { Store } from '../state/store';
import type { AppState, CommunitySubmission, Locale, StoryCategory } from '../types/domain';
import { el, mountChildren } from '../utils/dom';
import { formatShortDate } from '../utils/format';
import {
  downloadSubmissionsJson,
  type ValidationErrors,
  validateSubmission,
} from '../utils/validation';
import type { Component } from './Header';

const CATEGORIES: readonly StoryCategory[] = [
  'fiestas',
  'danzas',
  'costumbres',
  'agua',
  'gastronomia',
];

export function createContributeSection(store: Store<AppState>): Component<AppState> {
  const section = el('section', { className: 'section section--soft', id: 'aportar' });

  const eyebrowEl = el('span', { className: 'section-eyebrow' });
  const titleEl = el('h2', { className: 'section__title' });
  const subtitleEl = el('p', { className: 'section__subtitle' });

  const visualHeading = el('h3', { className: 'contribute-visual__title' });
  const visualLead = el('p', { className: 'contribute-visual__lead' });
  const visualCounter = el('span', { className: 'contribute-visual__counter' });

  const visualCard = el('aside', { className: 'contribute-visual' }, [
    el('img', {
      className: 'contribute-visual__img',
      attrs: {
        src: '/images/cultura-textil.jpg',
        alt: 'Textiles andinos tradicionales de Ayacucho',
        loading: 'lazy',
      },
    }),
    el('div', { className: 'contribute-visual__scrim' }),
    el('div', { className: 'contribute-visual__content' }, [
      visualCounter,
      visualHeading,
      visualLead,
    ]),
  ]);

  const authorLabel = el('label', { attrs: { for: 'input-author' } });
  const authorInput = el('input', {
    id: 'input-author',
    className: 'field__input',
    attrs: { type: 'text', required: 'true' },
  });
  const authorError = el('span', { className: 'field__error' });

  const relationLabel = el('label', { attrs: { for: 'input-relation' } });
  const relationInput = el('input', {
    id: 'input-relation',
    className: 'field__input',
    attrs: { type: 'text', required: 'true' },
  });
  const relationError = el('span', { className: 'field__error' });

  const categoryLabel = el('label', { attrs: { for: 'input-category' } });
  const categorySelect = el('select', { id: 'input-category', className: 'field__input' });

  const titleLabel = el('label', { attrs: { for: 'input-title' } });
  const titleInput = el('input', {
    id: 'input-title',
    className: 'field__input',
    attrs: { type: 'text', required: 'true' },
  });
  const titleError = el('span', { className: 'field__error' });

  const quechuaLabel = el('label', { attrs: { for: 'input-quechua' } });
  const quechuaInput = el('input', {
    id: 'input-quechua',
    className: 'field__input',
    attrs: { type: 'text' },
  });

  const bodyLabel = el('label', { attrs: { for: 'input-body' } });
  const bodyTextarea = el('textarea', {
    id: 'input-body',
    className: 'field__input field__textarea',
    attrs: { rows: '4', required: 'true' },
  });
  const bodyError = el('span', { className: 'field__error' });

  const submitButton = el('button', {
    className: 'btn btn--primary',
    attrs: { type: 'submit' },
  });
  const statusBanner = el('p', {
    className: 'form-status',
    attrs: { role: 'status', 'aria-live': 'polite' },
  });

  const form = el('form', { className: 'contribute-form', attrs: { novalidate: 'true' } }, [
    el('div', { className: 'form-grid' }, [
      el('div', { className: 'field' }, [authorLabel, authorInput, authorError]),
      el('div', { className: 'field' }, [relationLabel, relationInput, relationError]),
      el('div', { className: 'field' }, [categoryLabel, categorySelect]),
      el('div', { className: 'field' }, [quechuaLabel, quechuaInput]),
    ]),
    el('div', { className: 'field' }, [titleLabel, titleInput, titleError]),
    el('div', { className: 'field' }, [bodyLabel, bodyTextarea, bodyError]),
    el('div', { className: 'form-actions' }, [submitButton, statusBanner]),
  ]);

  const listHeading = el('h3', { className: 'subsection-title' });
  const exportButton = el('button', {
    className: 'btn btn--subtle',
    attrs: { type: 'button' },
  });
  const clearButton = el('button', {
    className: 'btn btn--danger-ghost',
    attrs: { type: 'button' },
  });
  const submissionsList = el('div', { className: 'stories-grid' });

  const listHeader = el('div', { className: 'list-header' }, [
    listHeading,
    el('div', { className: 'list-header__actions' }, [exportButton, clearButton]),
  ]);

  const splitLayout = el('div', { className: 'contribute-split' }, [visualCard, form]);

  const container = el('div', { className: 'container' }, [
    el('div', { className: 'section-head' }, [eyebrowEl, titleEl, subtitleEl]),
    splitLayout,
    listHeader,
    submissionsList,
  ]);
  section.appendChild(container);

  let currentErrors: ValidationErrors = {};
  let showSuccess = false;
  let lastLocale: Locale | null = null;
  let lastSubmissionsRef: readonly CommunitySubmission[] | null = null;

  function renderValidation(locale: Locale): void {
    authorError.textContent = currentErrors.authorName ? t(locale, currentErrors.authorName) : '';
    relationError.textContent = currentErrors.relation ? t(locale, currentErrors.relation) : '';
    titleError.textContent = currentErrors.title ? t(locale, currentErrors.title) : '';
    bodyError.textContent = currentErrors.body ? t(locale, currentErrors.body) : '';
    statusBanner.textContent = showSuccess ? t(locale, 'savedSuccess') : '';
  }

  form.addEventListener('submit', (event: SubmitEvent) => {
    event.preventDefault();
    const selectedCategory = categorySelect.value as StoryCategory;

    const result = validateSubmission({
      authorName: authorInput.value,
      relation: relationInput.value,
      category: selectedCategory,
      title: titleInput.value,
      quechuaWord: quechuaInput.value,
      body: bodyTextarea.value,
    });

    const locale = store.getState().locale;

    if (!result.ok) {
      currentErrors = result.error;
      showSuccess = false;
      renderValidation(locale);
      return;
    }

    currentErrors = {};
    showSuccess = true;
    renderValidation(locale);

    store.setState((prev) => ({
      ...prev,
      communitySubmissions: [result.value, ...prev.communitySubmissions],
    }));

    titleInput.value = '';
    quechuaInput.value = '';
    bodyTextarea.value = '';
  });

  exportButton.addEventListener('click', () => {
    const items = store.getState().communitySubmissions;
    if (items.length > 0) {
      downloadSubmissionsJson(items);
    }
  });

  clearButton.addEventListener('click', () => {
    store.setState((prev) => ({ ...prev, communitySubmissions: [] }));
    showSuccess = false;
    renderValidation(store.getState().locale);
  });

  function update(state: AppState): void {
    const localeChanged = state.locale !== lastLocale;
    const submissionsChanged = state.communitySubmissions !== lastSubmissionsRef;

    if (!localeChanged && !submissionsChanged) {
      return;
    }

    const { locale, communitySubmissions } = state;

    if (localeChanged) {
      eyebrowEl.textContent = `05 · ${t(locale, 'navContribute')}`;
      titleEl.textContent = t(locale, 'contributeTitle');
      subtitleEl.textContent = t(locale, 'contributeSubtitle');
      visualHeading.textContent = t(locale, 'contributeCardTitle');
      visualLead.textContent = t(locale, 'contributeCardLead');

      authorLabel.textContent = t(locale, 'fieldAuthor');
      authorInput.placeholder = t(locale, 'fieldAuthorPlaceholder');

      relationLabel.textContent = t(locale, 'fieldRelation');
      relationInput.placeholder = t(locale, 'fieldRelationPlaceholder');

      categoryLabel.textContent = t(locale, 'fieldCategory');
      const previousSelected = categorySelect.value || 'agua';
      mountChildren(
        categorySelect,
        CATEGORIES.map((category) =>
          el('option', {
            attrs: { value: category },
            text: pickText(STORY_CATEGORY_LABELS[category], locale),
          })
        )
      );
      categorySelect.value = previousSelected;

      titleLabel.textContent = t(locale, 'fieldTitle');
      titleInput.placeholder = t(locale, 'fieldTitlePlaceholder');

      quechuaLabel.textContent = t(locale, 'fieldQuechua');
      quechuaInput.placeholder = t(locale, 'fieldQuechuaPlaceholder');

      bodyLabel.textContent = t(locale, 'fieldBody');
      bodyTextarea.placeholder = t(locale, 'fieldBodyPlaceholder');

      submitButton.textContent = t(locale, 'submitButton');
      listHeading.textContent = t(locale, 'communityListTitle');
      exportButton.textContent = t(locale, 'exportButton');
      clearButton.textContent = t(locale, 'clearLocalButton');

      renderValidation(locale);
    }

    visualCounter.textContent = `${communitySubmissions.length} · ${t(locale, 'communityListTitle')}`;
    exportButton.disabled = communitySubmissions.length === 0;
    clearButton.disabled = communitySubmissions.length === 0;

    if (communitySubmissions.length === 0) {
      mountChildren(submissionsList, [
        el('p', { className: 'empty-state', text: t(locale, 'communityListEmpty') }),
      ]);
    } else {
      mountChildren(
        submissionsList,
        communitySubmissions.map((item) =>
          el('article', { className: `story-card story-card--${item.category}` }, [
            el('div', { className: 'card__meta-row' }, [
              el('span', {
                className: `badge badge--cat-${item.category}`,
                text: pickText(STORY_CATEGORY_LABELS[item.category], locale),
              }),
              item.quechuaWord
                ? el('span', { className: 'quechua-chip', text: item.quechuaWord })
                : null,
            ]),
            el('h4', { className: 'story-card__title', text: item.title }),
            el('p', { className: 'story-card__body', text: item.body }),
            el('div', { className: 'story-card__author' }, [
              el('div', { className: 'story-card__author-info' }, [
                el('strong', { text: `${item.authorName} · ${item.relation}` }),
                el('span', {
                  className: 'muted',
                  text: formatShortDate(item.createdAtIso, locale),
                }),
              ]),
            ]),
          ])
        )
      );
    }

    lastLocale = locale;
    lastSubmissionsRef = communitySubmissions;
  }

  return { element: section, update };
}
