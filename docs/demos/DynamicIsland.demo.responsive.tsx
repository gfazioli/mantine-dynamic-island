import { DynamicIsland } from '@gfazioli/mantine-dynamic-island';
import { Text } from '@mantine/core';
import { MantineDemo } from '@mantinex/demo';

const code = `
import { DynamicIsland } from '@gfazioli/mantine-dynamic-island';
import { Text } from '@mantine/core';

function Demo() {
  return (
    <DynamicIsland
      activity="Now playing"
      size={{ base: 32, sm: 40 }}
      compactWidth={{ base: 180, sm: 260 }}
      expandedWidth={{ base: '100%', sm: 420 }}
    >
      <DynamicIsland.Compact leading="♪" trailing={<b>2:14</b>}>
        Blue Hour
      </DynamicIsland.Compact>
      <DynamicIsland.Expanded>
        <Text fw={700}>Blue Hour</Text>
        <Text fz="xs" opacity={0.7}>Resize the window: the pill follows the breakpoints</Text>
      </DynamicIsland.Expanded>
    </DynamicIsland>
  );
}
`;

function Demo() {
  return (
    <DynamicIsland
      activity="Now playing"
      size={{ base: 32, sm: 40 }}
      compactWidth={{ base: 180, sm: 260 }}
      expandedWidth={{ base: '100%', sm: 420 }}
    >
      <DynamicIsland.Compact leading="♪" trailing={<b>2:14</b>}>
        Blue Hour
      </DynamicIsland.Compact>
      <DynamicIsland.Expanded>
        <Text fw={700}>Blue Hour</Text>
        <Text fz="xs" opacity={0.7}>
          Resize the window: the pill follows the breakpoints
        </Text>
      </DynamicIsland.Expanded>
    </DynamicIsland>
  );
}

export const responsive: MantineDemo = {
  type: 'code',
  component: Demo,
  code,
  defaultExpanded: false,
  minHeight: 180,
};
