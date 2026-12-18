import { DynamicIsland } from '@gfazioli/mantine-dynamic-island';
import { Button, Stack, Text } from '@mantine/core';
import { MantineDemo } from '@mantinex/demo';
import { useState } from 'react';

const code = `
import { DynamicIsland } from '@gfazioli/mantine-dynamic-island';
import { Button, Stack, Text } from '@mantine/core';
import { useState } from 'react';

function Demo() {
  const [expanded, setExpanded] = useState(false);

  return (
    <Stack align="center" gap="xl">
      <DynamicIsland
        activity="Export"
        expanded={expanded}
        onExpandedChange={setExpanded}
        autoCollapse={4000}
      >
        <DynamicIsland.Compact leading="Export" trailing={<b>64%</b>} />
        <DynamicIsland.Expanded>
          <Text fw={700}>Exporting design-tokens.zip</Text>
          <Text fz="xs" opacity={0.7}>Closes by itself after 4 seconds</Text>
        </DynamicIsland.Expanded>
      </DynamicIsland>
      <Button variant="default" onClick={() => setExpanded((value) => !value)}>
        {expanded ? 'Collapse' : 'Expand'} from outside
      </Button>
    </Stack>
  );
}
`;

function Demo() {
  const [expanded, setExpanded] = useState(false);

  return (
    <Stack align="center" gap="xl">
      <DynamicIsland
        activity="Export"
        expanded={expanded}
        onExpandedChange={setExpanded}
        autoCollapse={4000}
      >
        <DynamicIsland.Compact leading="Export" trailing={<b>64%</b>} />
        <DynamicIsland.Expanded>
          <Text fw={700}>Exporting design-tokens.zip</Text>
          <Text fz="xs" opacity={0.7}>
            Closes by itself after 4 seconds
          </Text>
        </DynamicIsland.Expanded>
      </DynamicIsland>
      <Button variant="default" onClick={() => setExpanded((value) => !value)}>
        {expanded ? 'Collapse' : 'Expand'} from outside
      </Button>
    </Stack>
  );
}

export const controlled: MantineDemo = {
  type: 'code',
  component: Demo,
  code,
  defaultExpanded: false,
  minHeight: 220,
};
