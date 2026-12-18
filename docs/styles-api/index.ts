import type { DynamicIslandFactory } from '@gfazioli/mantine-dynamic-island';
import type { StylesApiData } from '../components/styles-api.types';

const DynamicIsland: StylesApiData<DynamicIslandFactory> = {
  selectors: {
    root: 'Positioning and size container',
    shapes: 'SVG-filtered background layer',
    pill: 'Primary background',
    bubble: 'Secondary background',
    clip: 'Animated clipping window',
    toggle: 'Disclosure button',
    compact: 'Compact layout',
    expanded: 'Expanded layout',
    minimal: 'Secondary activity button',
  },
  vars: {
    root: {
      '--di-color': 'Surface color',
      '--di-radius': 'Expanded corner radius',
      '--di-offset': 'Inset from the anchored edge',
      '--di-size': 'Pill height and bubble diameter',
      '--di-compact-width': 'Compact width',
      '--di-expanded-width': 'Expanded width',
    },
  },
  modifiers: [
    { modifier: 'data-expanded', selector: 'root', condition: 'The card is open' },
    { modifier: 'data-split', selector: 'root', condition: 'The secondary bubble is visible' },
    { modifier: 'data-idle', selector: 'root', condition: 'No active item' },
    {
      modifier: 'data-position',
      selector: 'root',
      value: 'inline | top | bottom',
      condition: 'Based on position',
    },
    { modifier: 'data-reduced', selector: 'root', condition: 'Motion is reduced' },
  ],
};
export const STYLES_API_DATA = { DynamicIsland };
