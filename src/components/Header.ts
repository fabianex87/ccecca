import { ENABLE_THEME_PANEL_TOOL } from '../devtools/paletteSwapper/config';
import { t, type TranslationKey } from '../i18n/translations';
import type { Store } from '../state/store';
import type { AppState, Locale, PageId } from '../types/domain';
import { el, mountChildren } from '../utils/dom';
import { navigateToPage } from '../utils/router';

export interface Component<S> {
  readonly element: HTMLElement;
  update(state: S): void;
}

interface NavItem {
  readonly pageId: PageId;
  readonly labelKey: TranslationKey;
}

const NAV_ITEMS: readonly NavItem[] = [
  { pageId: 'inicio', labelKey: 'navHome' },
  { pageId: 'lugares', labelKey: 'navTerritory' },
  { pageId: 'costumbres', labelKey: 'navStories' },
  { pageId: 'calendario', labelKey: 'navCalendar' },
  { pageId: 'quechua', labelKey: 'navQuechua' },
  { pageId: 'compartir', labelKey: 'navContribute' },
];

export function createHeader(store: Store<AppState>): Component<AppState> {
  const header = el('header', { className: 'site-header' });
  let lastLocale: Locale | null = null;
  let lastPage: PageId | null = null;
  let lastThemeOpen: boolean | null = null;

  const setLocale = (locale: Locale): void => {
    store.setState((prev) => ({ ...prev, locale }));
  };

  const toggleThemePanel = (): void => {
    store.setState((prev) => ({ ...prev, isThemePanelOpen: !prev.isThemePanelOpen }));
  };

  const openPage = (pageId: PageId): void => {
    navigateToPage({ pageId });
    store.setState((prev) => ({ ...prev, activePage: pageId }));
  };

  function update(state: AppState): void {
    if (
      state.locale === lastLocale &&
      state.activePage === lastPage &&
      state.isThemePanelOpen === lastThemeOpen
    ) {
      return;
    }

    lastLocale = state.locale;
    lastPage = state.activePage;
    lastThemeOpen = state.isThemePanelOpen;

    const { locale, activePage, isThemePanelOpen } = state;

    const brand = el('a', { className: 'brand', attrs: { href: '#inicio' } }, [
      el('strong', { className: 'brand__name', text: t(locale, 'brandName') }),
      el('span', { className: 'brand__subtitle', text: t(locale, 'brandSubtitle') }),
    ]);
    brand.addEventListener('click', (event: MouseEvent) => {
      event.preventDefault();
      openPage('inicio');
    });

    const nav = el(
      'nav',
      { className: 'site-nav', attrs: { 'aria-label': 'Navegación principal' } },
      NAV_ITEMS.map((item) => {
        const isActive = item.pageId === activePage;
        const link = el('a', {
          className: `site-nav__link ${isActive ? 'is-active' : ''}`,
          attrs: {
            href: `#${item.pageId}`,
            'aria-current': isActive ? 'page' : 'false',
          },
          text: t(locale, item.labelKey),
        });
        link.addEventListener('click', (event: MouseEvent) => {
          event.preventDefault();
          openPage(item.pageId);
        });
        return link;
      })
    );

    const themeBtn = el(
      'button',
      {
        className: `ed-tool-btn ${isThemePanelOpen ? 'is-active' : ''}`,
        attrs: { type: 'button', 'aria-expanded': String(isThemePanelOpen) },
      },
      [
        el('span', { className: 'ed-tool-btn__swatch', attrs: { 'aria-hidden': 'true' } }),
        el('span', { text: t(locale, 'themeButton') }),
      ]
    );
    themeBtn.addEventListener('click', toggleThemePanel);

    const esButton = el('button', {
      className: `lang-toggle__btn ${locale === 'es' ? 'is-active' : ''}`,
      attrs: { type: 'button', title: 'Español', 'aria-pressed': String(locale === 'es') },
      text: 'ES',
    });
    esButton.addEventListener('click', () => setLocale('es'));

    const quButton = el('button', {
      className: `lang-toggle__btn ${locale === 'qu' ? 'is-active' : ''}`,
      attrs: { type: 'button', title: 'Quechua (Runasimi)', 'aria-pressed': String(locale === 'qu') },
      text: 'QU',
    });
    quButton.addEventListener('click', () => setLocale('qu'));

    const langSwitch = el('div', { className: 'lang-toggle', attrs: { role: 'group' } }, [
      esButton,
      el('span', { className: 'lang-toggle__sep', attrs: { 'aria-hidden': 'true' }, text: '/' }),
      quButton,
    ]);

    const tools = el('div', { className: 'header-tools' }, [
      ENABLE_THEME_PANEL_TOOL ? themeBtn : null,
      langSwitch,
    ]);

    const inner = el('div', { className: 'container site-header__inner' }, [
      brand,
      nav,
      tools,
    ]);

    mountChildren(header, [inner]);
  }

  return { element: header, update };
}
