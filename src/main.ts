import './styles/main.css';

import { createCalendarSection } from './components/CalendarSection';
import { createContributeSection } from './components/ContributeSection';
import { createFooter } from './components/Footer';
import { createGalleryCarousel } from './components/GalleryCarousel';
import { createHeader, type Component } from './components/Header';
import { createHero } from './components/Hero';
import { createQuechuaGlossary } from './components/QuechuaGlossary';
import { createStoriesSection } from './components/StoriesSection';
import { createThemePanel } from './components/ThemePanel';
import { PaletteSwapperTool } from 'palette-swapper';
import {
  ENABLE_PALETTE_SWAPPER_TOOL,
  ENABLE_THEME_PANEL_TOOL,
} from './config/devtools';
import { createAppStore } from './state/store';
import type { AppState, PageId, PaletteColors } from './types/domain';
import { el, requireElement } from './utils/dom';
import { parsePageFromHash } from './utils/router';
import { applyPaletteToDocument } from './utils/theme';

function bootstrap(): void {
  const root = requireElement<HTMLDivElement>('#app');
  const store = createAppStore();

  const header = createHeader(store);
  const themePanel = ENABLE_THEME_PANEL_TOOL ? createThemePanel(store) : null;
  const footer = createFooter();

  const pages: Readonly<Record<PageId, Component<AppState>>> = {
    inicio: createHero(store),
    lugares: createGalleryCarousel(store),
    costumbres: createStoriesSection(store),
    calendario: createCalendarSection(store),
    quechua: createQuechuaGlossary(store),
    compartir: createContributeSection(store),
  };

  const main = el('main', { className: 'app-main' });
  const rootNodes: HTMLElement[] = [header.element];
  if (themePanel) {
    rootNodes.push(themePanel.element);
  }
  rootNodes.push(main, footer.element);
  root.replaceChildren(...rootNodes);

  let appliedPalette: PaletteColors | null = null;
  let mountedPage: PageId | null = null;

  const renderAll = (state: AppState): void => {
    document.documentElement.lang = state.locale;

    if (state.palette !== appliedPalette) {
      applyPaletteToDocument(state.palette);
      appliedPalette = state.palette;
    }

    if (state.activePage !== mountedPage) {
      main.replaceChildren(pages[state.activePage].element);
      mountedPage = state.activePage;
    }

    header.update(state);
    themePanel?.update(state);
    pages[state.activePage].update(state);
    footer.update(state);
  };

  window.addEventListener('hashchange', () => {
    const nextPage = parsePageFromHash({ rawHash: window.location.hash });
    if (nextPage !== store.getState().activePage) {
      store.setState((prev) => ({ ...prev, activePage: nextPage }));
    }
  });

  store.subscribe(renderAll);
  renderAll(store.getState());

  if (ENABLE_PALETTE_SWAPPER_TOOL) {
    void import('palette-swapper/style.css');
    const paletteSwapper = new PaletteSwapperTool<PaletteColors>({
      enabled: ENABLE_PALETTE_SWAPPER_TOOL,
      initialPalette: store.getState().palette,
      labels: {
        background: 'BG',
        surface: 'Card',
        text: 'Text',
        primary: 'Acc 1',
        secondary: 'Acc 2',
      },
      onChange: (nextPalette) => {
        store.setState((prev) => ({
          ...prev,
          activePresetId: 'custom',
          palette: nextPalette,
        }));
      },
    });

    paletteSwapper.mount();

    store.subscribe((state) => {
      paletteSwapper.setPalette({ palette: state.palette });
    });
  }
}

bootstrap();
