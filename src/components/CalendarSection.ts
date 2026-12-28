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
  const section = el('section', { className: 'page-view', id: 'calendario' });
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
        className: `ed-tab ${isActive ? 'is-active' : ''}`,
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

    const rows = filteredEvents.map((event) => {
      const monthNum = String(event.month).padStart(2, '0');
      const monthName = pickText(MONTH_LABELS[event.month], locale);
      const exactDateLabel =
        event.day !== undefined
          ? locale === 'es'
            ? `${event.day} de ${monthName.toLowerCase()}`
            : `${event.day} · ${monthName}`
          : monthName;

      return el('article', { className: 'almanac-row' }, [
        el('div', { className: 'almanac-row__date' }, [
          el('span', { className: 'almanac-row__num', text: monthNum }),
          el('div', { className: 'almanac-row__date-copy' }, [
            el('strong', {
              className: `almanac-row__exact ${event.day !== undefined ? 'is-featured' : ''}`,
              text: exactDateLabel,
            }),
            el('span', {
              className: 'almanac-row__kind',
              text: pickText(EVENT_KIND_LABELS[event.kind], locale),
            }),
          ]),
        ]),
        el('div', { className: 'almanac-row__title-col' }, [
          el('h2', { className: 'almanac-row__title', text: pickText(event.name, locale) }),
          event.quechuaName
            ? el('span', { className: 'almanac-row__quechua', text: event.quechuaName })
            : null,
        ]),
        el('p', { className: 'almanac-row__desc', text: pickText(event.description, locale) }),
      ]);
    });

    const container = el('div', { className: 'container' }, [
      el('header', { className: 'page-head' }, [
        el('div', { className: 'page-head__main' }, [
          el('p', { className: 'page-head__kicker', text: t(locale, 'navCalendar') }),
          el('h1', { className: 'page-head__title', text: t(locale, 'calendarTitle') }),
        ]),
        el('p', { className: 'page-head__subtitle', text: t(locale, 'calendarSubtitle') }),
      ]),
      el('div', { className: 'ed-toolbar' }, [el('div', { className: 'ed-tabs' }, filters)]),
      el('div', { className: 'almanac-list' }, rows),
    ]);

    mountChildren(section, [container]);
  }

  return { element: section, update };
}
