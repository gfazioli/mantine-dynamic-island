import { DynamicIsland } from '@gfazioli/mantine-dynamic-island';
import { MantineDemo } from '@mantinex/demo';
import { useState } from 'react';

export { ActivityGallery } from './ActivityGallery';

export const configurator: MantineDemo = {
  type: 'configurator',
  component: (props) => (
    <DynamicIsland activity="Build" {...props}>
      <DynamicIsland.Compact leading="CI" trailing="42/118 tests" />
      <DynamicIsland.Expanded>Running tests on refactor/auth</DynamicIsland.Expanded>
      <DynamicIsland.Minimal>25</DynamicIsland.Minimal>
    </DynamicIsland>
  ),
  code: `import { DynamicIsland } from '@gfazioli/mantine-dynamic-island';

function Demo() {
  return (
    <DynamicIsland activity="Build"{{props}}>
      <DynamicIsland.Compact leading="CI" trailing="42/118 tests" />
      <DynamicIsland.Expanded>Running tests on refactor/auth</DynamicIsland.Expanded>
      <DynamicIsland.Minimal>25</DynamicIsland.Minimal>
    </DynamicIsland>
  );
}`,
  minHeight: 200,
  controls: [
    { type: 'color', prop: 'color', initialValue: 'dark.9', libraryValue: '#000' },
    { type: 'number', prop: 'size', initialValue: 36, libraryValue: 36, min: 28, max: 64, step: 2 },
    {
      type: 'number',
      prop: 'compactWidth',
      initialValue: 232,
      libraryValue: 232,
      min: 150,
      max: 320,
      step: 2,
    },
    {
      type: 'number',
      prop: 'radius',
      initialValue: 38,
      libraryValue: 38,
      min: 0,
      max: 48,
      step: 1,
    },
    { type: 'boolean', prop: 'reducedMotion', initialValue: false, libraryValue: false },
  ],
};

function Controlled() {
  const [open, setOpen] = useState(false);
  return (
    <DynamicIsland activity="Export" expanded={open} onExpandedChange={setOpen} autoCollapse={4000}>
      <DynamicIsland.Compact leading="Export" trailing="64%" />
      <DynamicIsland.Expanded>Exporting design-tokens.zip…</DynamicIsland.Expanded>
    </DynamicIsland>
  );
}
export const controlled: MantineDemo = {
  type: 'code',
  component: Controlled,
  defaultExpanded: false,
  minHeight: 160,
  code: `import { DynamicIsland } from '@gfazioli/mantine-dynamic-island';
import { useState } from 'react';

function Controlled() {
  const [open, setOpen] = useState(false);
  return (
    <DynamicIsland activity="Export" expanded={open} onExpandedChange={setOpen} autoCollapse={4000}>
      <DynamicIsland.Compact leading="Export" trailing="64%" />
      <DynamicIsland.Expanded>Exporting design-tokens.zip…</DynamicIsland.Expanded>
    </DynamicIsland>
  );
}`,
};
