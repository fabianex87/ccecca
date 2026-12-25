import { t, type TranslationKey } from '../i18n/translations';
import type { Store } from '../state/store';
import type { AppState, Locale } from '../types/domain';
import { el, mountChildren } from '../utils/dom';

export interface Component<S> {
  readonly element: HTMLElement;
  update(state: S): void;
}

interface NavItem {
  readonly href: string;
  readonly labelKey: TranslationKey;
}

const NAV_ITEMS: readonly NavItem[] = [
  { href: '#territorio', labelKey: 'navTerritory' },
  { href: '#quechua', labelKey: 'navQuechua' },
  { href: '#memoria', labelKey: 'navStories' },
  { href: '#calendario', labelKey: 'navCalendar' },
  { href: '#aportar', labelKey: 'navContribute' },
];

export function createHeader(store: Store<AppState>): Component<AppState> {
  const header = el('header', { className: 'site-header' });
  let lastLocale: Locale | null = null;
  let lastThemeOpen: boolean | null = null;

  const setLocale = (locale: Locale): void => {
    store.setState((prev) => ({ ...prev, locale }));
  };

  const toggleThemePanel = (): void => {
    store.setState((prev) => ({ ...prev, isThemePanelOpen: !prev.isThemePanelOpen }));
  };

  function update(state: AppState): void {
    if (state.locale === lastLocale && state.isThemePanelOpen === lastThemeOpen) {
      return;
    }
    lastLocale = state.locale;
    lastThemeOpen = state.isThemePanelOpen;
    const { locale, isThemePanelOpen } = state;

    const brand = el('a', { className: 'brand', attrs: { href: '#top' } }, [
      el('span', { className: 'brand__mark', attrs: { 'aria-hidden': 'true' }, text: 'C' }),
      el('span', { className: 'brand__copy' }, [
        el('strong', { className: 'brand__name', text: t(locale, 'brandName') }),
        el('span', { className: 'brand__subtitle', text: t(locale, 'brandSubtitle') }),
      ]),
    ]);

    const nav = el(
      'nav',
      { className: 'site-nav', attrs: { 'aria-label': 'Navegación principal' } },
      NAV_ITEMS.map((item) =>
        el('a', {
          className: 'site-nav__link',
          attrs: { href: item.href },
          text: t(locale, item.labelKey),
        })
      )
    );

    const themeBtn = el(
      'button',
      {
        className: `theme-trigger ${isThemePanelOpen ? 'is-active' : ''}`,
        attrs: {
          type: 'button',
          'aria-expanded': String(isThemePanelOpen),
        },
      },
      [
        el('span', { className: 'theme-trigger__dots', attrs: { 'aria-hidden': 'true' } }, [
          el('span', { className: 'theme-trigger__dot theme-trigger__dot--primary' }),
          el('span', { className: 'theme-trigger__dot theme-trigger__dot--secondary' }),
        ]),
        el('span', { text: t(locale, 'themeButton') }),
      ]
    );
    themeBtn.addEventListener('click', toggleThemePanel);

    const esButton = el('button', {
      className: `lang-switch__btn ${locale === 'es' ? 'is-active' : ''}`,
      attrs: { type: 'button', title: 'Español', 'aria-pressed': String(locale === 'es') },
      text: 'ES',
    });
    esButton.addEventListener('click', () => setLocale('es'));

    const quButton = el('button', {
      className: `lang-switch__btn ${locale === 'qu' ? 'is-active' : ''}`,
      attrs: { type: 'button', title: 'Quechua (Runasimi)', 'aria-pressed': String(locale === 'qu') },
      text: 'QU',
    });
    quButton.addEventListener('click', () => setLocale('qu'));

    const langSwitch = el('div', { className: 'lang-switch', attrs: { role: 'group' } }, [
      esButton,
      quButton,
    ]);

    const tools = el('div', { className: 'header-tools' }, [themeBtn, langSwitch]);

    const inner = el('div', { className: 'container site-header__inner' }, [
      brand,
      nav,
      tools,
    ]);

    mountChildren(header, [inner]);
  }

  return { element: header, update };
}
