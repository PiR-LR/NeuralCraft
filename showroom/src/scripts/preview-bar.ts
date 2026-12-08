import { inspirations } from '../data/inspirations';

const bar = document.querySelector<HTMLElement>('[data-preview-bar]');
if (bar) {
  const concept = bar.querySelector<HTMLSelectElement>('[data-preview-site]')!;
  const model = bar.querySelector<HTMLSelectElement>('[data-preview-direction]')!;
  const palette = bar.querySelector<HTMLSelectElement>('[data-preview-palette]')!;
  const current = inspirations.find((item) => item.id === concept.value)!;

  const initialPalette = new URLSearchParams(location.search).get('palette');
  palette.value = current.palettes.find((option) => option.id === initialPalette)?.id
    ?? current.palettes[0].id;

  function openDemo(conceptId: string, modelId: string, paletteId: string) {
    const url = new URL('/demos/' + conceptId + '/' + modelId + '/', location.origin);
    url.searchParams.set('palette', paletteId);
    location.assign(url);
  }

  concept.addEventListener('change', () => {
    const next = inspirations.find((item) => item.id === concept.value)!;
    openDemo(next.id, next.directions[0].id, next.palettes[0].id);
  });

  model.addEventListener('change', () => openDemo(current.id, model.value, palette.value));

  palette.addEventListener('change', () => {
    const url = new URL(location.href);
    url.searchParams.set('palette', palette.value);
    history.replaceState(history.state, '', url);
    document.dispatchEvent(new CustomEvent('neuralcraft:palette', { detail: palette.value }));
  });

  new ResizeObserver(() => {
    document.documentElement.style.setProperty('--preview-height', bar.getBoundingClientRect().height + 'px');
  }).observe(bar);
}
