import { DynamicIsland } from '@gfazioli/mantine-dynamic-island';
import { Button, Group, Loader, Progress, Text } from '@mantine/core';
import { MantineDemo } from '@mantinex/demo';

const code = `
import { DynamicIsland } from '@gfazioli/mantine-dynamic-island';
import { Button, Group, Loader, Progress, Text } from '@mantine/core';

function Demo() {
  return (
    <DynamicIsland activity="Running tests"{{props}}>
      <DynamicIsland.Compact
        leading={<Loader size={16} color="green.4" />}
        trailing={<Text fz="xs" fw={700} c="green.4">42/118</Text>}
      >
        refactor/auth
      </DynamicIsland.Compact>
      <DynamicIsland.Expanded>
        <Group justify="space-between" wrap="nowrap">
          <div>
            <Text fw={700}>Running tests</Text>
            <Text fz="xs" opacity={0.7}>refactor/auth · 42 of 118</Text>
          </div>
          <Button size="compact-xs" color="red" variant="light" radius="xl">
            Stop
          </Button>
        </Group>
        <Progress value={36} color="green.4" size={5} mt="md" />
      </DynamicIsland.Expanded>
      <DynamicIsland.Minimal>CI</DynamicIsland.Minimal>
    </DynamicIsland>
  );
}
`;

function Demo(props: any) {
  return (
    <DynamicIsland activity="Running tests" {...props}>
      <DynamicIsland.Compact
        leading={<Loader size={16} color="green.4" />}
        trailing={
          <Text fz="xs" fw={700} c="green.4">
            42/118
          </Text>
        }
      >
        refactor/auth
      </DynamicIsland.Compact>
      <DynamicIsland.Expanded>
        <Group justify="space-between" wrap="nowrap">
          <div>
            <Text fw={700}>Running tests</Text>
            <Text fz="xs" opacity={0.7}>
              refactor/auth · 42 of 118
            </Text>
          </div>
          <Button size="compact-xs" color="red" variant="light" radius="xl">
            Stop
          </Button>
        </Group>
        <Progress value={36} color="green.4" size={5} mt="md" />
      </DynamicIsland.Expanded>
      <DynamicIsland.Minimal>CI</DynamicIsland.Minimal>
    </DynamicIsland>
  );
}

export const configurator: MantineDemo = {
  type: 'configurator',
  component: Demo,
  code,
  minHeight: 220,
  controls: [
    { type: 'color', prop: 'color', initialValue: '#000', libraryValue: '#000' },
    { type: 'boolean', prop: 'autoContrast', initialValue: false, libraryValue: false },
    { type: 'number', prop: 'size', initialValue: 36, libraryValue: 36, min: 28, max: 56, step: 2 },
    {
      type: 'number',
      prop: 'compactWidth',
      initialValue: 232,
      libraryValue: 232,
      min: 160,
      max: 320,
      step: 4,
    },
    {
      type: 'number',
      prop: 'expandedWidth',
      initialValue: 372,
      libraryValue: 372,
      min: 260,
      max: 480,
      step: 4,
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
