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
  const section = el('section', { className: 'page-view', id: 'compartir' });

  const kickerEl = el('p', { className: 'page-head__kicker' });
  const titleEl = el('h1', { className: 'page-head__title' });
  const subtitleEl = el('p', { className: 'page-head__subtitle' });

  const visualHeading = el('h2', { className: 'journal-aside__title' });
  const visualLead = el('p', { className: 'journal-aside__lead' });

  const aside = el('aside', { className: 'journal-aside' }, [
    el('div', { className: 'journal-aside__frame' }, [
      el('img', {
        className: 'journal-aside__img',
        attrs: {
          src: '/images/cultura-textil.jpg',
          alt: 'Textiles andinos tradicionales de Ayacucho',
          loading: 'lazy',
        },
      }),
    ]),
    visualHeading,
    visualLead,
  ]);

  const authorLabel = el('label', { attrs: { for: 'input-author' } });
  const authorInput = el('input', {
    id: 'input-author',
    className: 'ed-input',
    attrs: { type: 'text', required: 'true' },
  });
  const authorError = el('span', { className: 'ed-error' });

  const relationLabel = el('label', { attrs: { for: 'input-relation' } });
  const relationInput = el('input', {
    id: 'input-relation',
    className: 'ed-input',
    attrs: { type: 'text', required: 'true' },
  });
  const relationError = el('span', { className: 'ed-error' });

  const categoryLabel = el('label', { attrs: { for: 'input-category' } });
  const categorySelect = el('select', { id: 'input-category', className: 'ed-input' });

  const titleLabel = el('label', { attrs: { for: 'input-title' } });
  const titleInput = el('input', {
    id: 'input-title',
    className: 'ed-input',
    attrs: { type: 'text', required: 'true' },
  });
  const titleError = el('span', { className: 'ed-error' });

  const quechuaLabel = el('label', { attrs: { for: 'input-quechua' } });
  const quechuaInput = el('input', {
    id: 'input-quechua',
    className: 'ed-input',
    attrs: { type: 'text' },
  });

  const bodyLabel = el('label', { attrs: { for: 'input-body' } });
  const bodyTextarea = el('textarea', {
    id: 'input-body',
    className: 'ed-input ed-textarea',
    attrs: { rows: '4', required: 'true' },
  });
  const bodyError = el('span', { className: 'ed-error' });

  const submitButton = el('button', {
    className: 'ed-btn ed-btn--primary',
    attrs: { type: 'submit' },
  });
  const statusBanner = el('p', {
    className: 'ed-status',
    attrs: { role: 'status', 'aria-live': 'polite' },
  });

  const form = el('form', { className: 'journal-form', attrs: { novalidate: 'true' } }, [
    el('div', { className: 'journal-form__grid' }, [
      el('div', { className: 'ed-field' }, [authorLabel, authorInput, authorError]),
      el('div', { className: 'ed-field' }, [relationLabel, relationInput, relationError]),
      el('div', { className: 'ed-field' }, [categoryLabel, categorySelect]),
      el('div', { className: 'ed-field' }, [quechuaLabel, quechuaInput]),
    ]),
    el('div', { className: 'ed-field' }, [titleLabel, titleInput, titleError]),
    el('div', { className: 'ed-field' }, [bodyLabel, bodyTextarea, bodyError]),
    el('div', { className: 'journal-form__actions' }, [submitButton, statusBanner]),
  ]);

  const listHeading = el('h2', { className: 'journal-list-head__title' });
  const exportButton = el('button', {
    className: 'ed-text-btn',
    attrs: { type: 'button' },
  });
  const clearButton = el('button', {
    className: 'ed-text-btn ed-text-btn--accent',
    attrs: { type: 'button' },
  });
  const submissionsList = el('div', { className: 'journal-entries' });

  const listHeader = el('div', { className: 'journal-list-head' }, [
    listHeading,
    el('div', { className: 'journal-list-head__actions' }, [exportButton, clearButton]),
  ]);

  const container = el('div', { className: 'container' }, [
    el('header', { className: 'page-head' }, [
      el('div', { className: 'page-head__main' }, [kickerEl, titleEl]),
      subtitleEl,
    ]),
    el('div', { className: 'journal-spread' }, [aside, form]),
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
      kickerEl.textContent = t(locale, 'navContribute');
      titleEl.textContent = t(locale, 'contributeTitle');
      subtitleEl.textContent = t(locale, 'contributeSubtitle');
      visualHeading.textContent = t(locale, 'contributeCardTitle');
      visualLead.textContent = t(locale, 'contributeCardLead');

      authorLabel.textContent = t(locale, 'fieldAuthor');
      authorInput.placeholder = t(locale, 'fieldAuthorPlaceholder');

      relationLabel.textContent = t(locale, 'fieldRelation');
      relationInput.placeholder = t(locale, 'fieldRelationPlaceholder');

      categoryLabel.textContent = t(locale, 'fieldCategory');
      const previousSelected = categorySelect.value || 'fiestas';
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

    exportButton.disabled = communitySubmissions.length === 0;
    clearButton.disabled = communitySubmissions.length === 0;

    if (communitySubmissions.length === 0) {
      mountChildren(submissionsList, [
        el('p', { className: 'ed-empty', text: t(locale, 'communityListEmpty') }),
      ]);
    } else {
      mountChildren(
        submissionsList,
        communitySubmissions.map((item) =>
          el('article', { className: 'journal-entry' }, [
            el('div', { className: 'journal-entry__meta' }, [
              el('span', { text: pickText(STORY_CATEGORY_LABELS[item.category], locale) }),
              item.quechuaWord ? el('span', { text: `· ${item.quechuaWord}` }) : null,
              el('span', { text: formatShortDate(item.createdAtIso, locale) }),
            ]),
            el('h3', { className: 'journal-entry__title', text: item.title }),
            el('p', { className: 'journal-entry__body', text: item.body }),
            el('p', {
              className: 'journal-entry__author',
              text: `${item.authorName} — ${item.relation}`,
            }),
          ])
        )
      );
    }

    lastLocale = locale;
    lastSubmissionsRef = communitySubmissions;
  }

  return { element: section, update };
}
