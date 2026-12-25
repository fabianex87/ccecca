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
import { createAppStore } from './state/store';
import type { AppState, PaletteColors } from './types/domain';
import { el, requireElement } from './utils/dom';
import { applyPaletteToDocument } from './utils/theme';

function bootstrap(): void {
  const root = requireElement<HTMLDivElement>('#app');
  const store = createAppStore();

  const header = createHeader(store);
  const themePanel = createThemePanel(store);
  const hero = createHero();
  const gallery = createGalleryCarousel(store);
  const quechua = createQuechuaGlossary(store);
  const stories = createStoriesSection(store);
  const calendar = createCalendarSection(store);
  const contribute = createContributeSection(store);
  const footer = createFooter();

  const components: readonly Component<AppState>[] = [
    header,
    themePanel,
    hero,
    gallery,
    quechua,
    stories,
    calendar,
    contribute,
    footer,
  ];

  const main = el('main', {}, [
    hero.element,
    gallery.element,
    quechua.element,
    stories.element,
    calendar.element,
    contribute.element,
  ]);

  root.replaceChildren(header.element, themePanel.element, main, footer.element);

  let appliedPalette: PaletteColors | null = null;

  const renderAll = (state: AppState): void => {
    document.documentElement.lang = state.locale;
    if (state.palette !== appliedPalette) {
      applyPaletteToDocument(state.palette);
      appliedPalette = state.palette;
    }
    for (const component of components) {
      component.update(state);
    }
  };

  store.subscribe(renderAll);
  renderAll(store.getState());
}

bootstrap();
