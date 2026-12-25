import './styles/main.css';

import { createCalendarSection } from './components/CalendarSection';
import { createContributeSection } from './components/ContributeSection';
import { createFooter } from './components/Footer';
import { createGalleryCarousel } from './components/GalleryCarousel';
import { createHeader, type Component } from './components/Header';
import { createHero } from './components/Hero';
import { createQuechuaGlossary } from './components/QuechuaGlossary';
import { createStoriesSection } from './components/StoriesSection';
import { createTerritorySection } from './components/TerritorySection';
import { createAppStore } from './state/store';
import type { AppState } from './types/domain';
import { el, requireElement } from './utils/dom';

function bootstrap(): void {
  const root = requireElement<HTMLDivElement>('#app');
  const store = createAppStore();

  const header = createHeader(store);
  const hero = createHero();
  const gallery = createGalleryCarousel(store);
  const territory = createTerritorySection();
  const quechua = createQuechuaGlossary(store);
  const stories = createStoriesSection(store);
  const calendar = createCalendarSection(store);
  const contribute = createContributeSection(store);
  const footer = createFooter();

  const components: readonly Component<AppState>[] = [
    header,
    hero,
    gallery,
    territory,
    quechua,
    stories,
    calendar,
    contribute,
    footer,
  ];

  const main = el('main', {}, [
    hero.element,
    gallery.element,
    territory.element,
    quechua.element,
    stories.element,
    calendar.element,
    contribute.element,
  ]);

  root.replaceChildren(header.element, main, footer.element);

  const renderAll = (state: AppState): void => {
    document.documentElement.lang = state.locale;
    for (const component of components) {
      component.update(state);
    }
  };

  store.subscribe(renderAll);
  renderAll(store.getState());
}

bootstrap();
