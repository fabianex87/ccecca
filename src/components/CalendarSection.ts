import { CALENDAR_EVENTS } from '../data/cceccaData';
import { EVENT_KIND_LABELS, MONTH_LABELS, pickText, t } from '../i18n/translations';
import type { Store } from '../state/store';
import type { AppState, EventKind, Locale } from '../types/domain';
import { el, mountChildren } from '../utils/dom';
import type { Component } from './Header';

const EVENT_KINDS: readonly (EventKind | 'all')[] = [
  'all',
  'fiesta',
  'faena',
  'cosecha',
  'siembra',
];

export function createCalendarSection(store: Store<AppState>): Component<AppState> {
  const section = el('section', { className: 'section section--light', id: 'calendario' });
  let lastLocale: Locale | null = null;
  let lastEventKind: EventKind | 'all' | null = null;

  function update(state: AppState): void {
    if (state.locale === lastLocale && state.selectedEventKind === lastEventKind) {
      return;
    }
    lastLocale = state.locale;
    lastEventKind = state.selectedEventKind;
    const { locale, selectedEventKind } = state;

    const filters = EVENT_KINDS.map((kind) => {
      const label =
        kind === 'all' ? t(locale, 'filterAll') : pickText(EVENT_KIND_LABELS[kind], locale);
      const isActive = selectedEventKind === kind;
      const btn = el('button', {
        className: `filter-pill ${isActive ? 'is-active' : ''}`,
        attrs: { type: 'button', 'aria-pressed': String(isActive) },
        text: label,
      });
      btn.addEventListener('click', () => {
        store.setState((prev) => ({ ...prev, selectedEventKind: kind }));
      });
      return btn;
    });

    const filteredEvents = CALENDAR_EVENTS.filter(
      (event) => selectedEventKind === 'all' || event.kind === selectedEventKind
    );

    const timeline = filteredEvents.map((event) => {
      const monthNum = String(event.month).padStart(2, '0');
      const monthName = pickText(MONTH_LABELS[event.month], locale);
      const exactDateLabel =
        event.day !== undefined
          ? locale === 'es'
            ? `${event.day} de ${monthName.toLowerCase()}`
            : `${event.day} · ${monthName}`
          : null;

      return el('article', { className: 'timeline-item' }, [
        el('div', { className: 'timeline-item__marker' }, [
          el('span', { className: 'timeline-item__num', text: monthNum }),
          el('span', { className: 'timeline-item__month', text: monthName }),
        ]),
        el('div', { className: 'timeline-item__card' }, [
          el('div', { className: 'card__meta-row' }, [
            exactDateLabel
              ? el('span', { className: 'badge badge--cat-fiestas', text: exactDateLabel })
              : null,
            el('span', {
              className: 'badge badge--water',
              text: pickText(EVENT_KIND_LABELS[event.kind], locale),
            }),
            event.quechuaName
              ? el('span', { className: 'quechua-chip', text: event.quechuaName })
              : null,
          ]),
          el('h3', { className: 'timeline-item__title', text: pickText(event.name, locale) }),
          el('p', { className: 'timeline-item__desc', text: pickText(event.description, locale) }),
        ]),
      ]);
    });

    const container = el('div', { className: 'container' }, [
      el('div', { className: 'section-head' }, [
        el('span', { className: 'section-eyebrow', text: `04 · ${t(locale, 'navCalendar')}` }),
        el('h2', { className: 'section__title', text: t(locale, 'calendarTitle') }),
        el('p', { className: 'section__subtitle', text: t(locale, 'calendarSubtitle') }),
      ]),
      el('div', { className: 'filter-row' }, filters),
      el('div', { className: 'timeline' }, timeline),
    ]);

    mountChildren(section, [container]);
  }

  return { element: section, update };
}
