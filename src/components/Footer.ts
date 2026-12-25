import { t } from '../i18n/translations';
import type { AppState, Locale } from '../types/domain';
import { el, mountChildren } from '../utils/dom';
import type { Component } from './Header';

export function createFooter(): Component<AppState> {
  const footer = el('footer', { className: 'site-footer' });
  let lastLocale: Locale | null = null;

  function update(state: AppState): void {
    if (state.locale === lastLocale) {
      return;
    }
    lastLocale = state.locale;
    const { locale } = state;

    const inner = el('div', { className: 'container site-footer__inner' }, [
      el('div', {}, [
        el('strong', { text: `${t(locale, 'brandName')} · ${t(locale, 'brandSubtitle')}` }),
        el('p', { className: 'site-footer__note', text: t(locale, 'footerNote') }),
      ]),
      el('p', { className: 'site-footer__tech', text: t(locale, 'footerBuiltWith') }),
    ]);

    mountChildren(footer, [inner]);
  }

  return { element: footer, update };
}
