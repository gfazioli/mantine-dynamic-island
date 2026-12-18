import type { DynamicIslandFactory } from '@gfazioli/mantine-dynamic-island';
import type { StylesApiData } from '../components/styles-api.types';

export const DynamicIslandStylesApi: StylesApiData<DynamicIslandFactory> = {
  selectors: {
    root: 'Root element: reserves the compact height, or is fixed to a viewport edge',
    shapes: 'Layer of the pill and the bubble, drawn through the goo filter that joins them',
    pill: 'Background of the pill and of the expanded card',
    bubble: 'Background of the secondary bubble',
    clip: 'Window that animates between the compact and the expanded size',
    toggle: 'Invisible button over the pill that expands and collapses it',
    content:
      'Layer as wide as the island that centres both presentations; percentage widths resolve against it',
    compact: 'Container of the compact presentation',
    summary: 'DynamicIsland.Compact root, a row of leading, body and trailing',
    leading: 'Leading slot of DynamicIsland.Compact',
    body: 'Center slot of DynamicIsland.Compact, truncated when space runs out',
    trailing: 'Trailing slot of DynamicIsland.Compact',
    expanded: 'Container of the expanded presentation',
    minimal: 'Button of the secondary bubble',
  },

  vars: {
    root: {
      '--di-color': 'Background of the pill and the bubble',
      '--di-text': 'Text color, set by autoContrast; white when not set',
      '--di-radius': 'Corner radius of the expanded card',
      '--di-offset': 'Distance from the anchored edge',
      '--di-size': 'Height of the pill and diameter of the bubble',
      '--di-compact-width': 'Width of the compact pill',
      '--di-expanded-width': 'Width of the expanded card',
    },
  },

  modifiers: [
    { modifier: 'data-expanded', selector: 'root', condition: 'The card is open' },
    { modifier: 'data-split', selector: 'root', condition: 'The secondary bubble is visible' },
    { modifier: 'data-idle', selector: 'root', condition: 'There is no activity' },
    {
      modifier: 'data-position',
      selector: 'root',
      value: 'inline | top | bottom',
      condition: 'Based on the position prop',
    },
    {
      modifier: 'data-reduced',
      selector: 'root',
      condition: 'The reducedMotion prop or the system preference reduces motion',
    },
  ],
};
