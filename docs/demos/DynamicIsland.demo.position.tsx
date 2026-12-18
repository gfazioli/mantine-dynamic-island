import { DynamicIsland } from '@gfazioli/mantine-dynamic-island';
import { Box, SegmentedControl, Stack } from '@mantine/core';
import { MantineDemo } from '@mantinex/demo';
import { useState } from 'react';

const code = `
import { DynamicIsland } from '@gfazioli/mantine-dynamic-island';
import { Box, SegmentedControl, Stack } from '@mantine/core';
import { useState } from 'react';

type Position = 'inline' | 'top' | 'bottom';

function Demo() {
  const [position, setPosition] = useState<Position>('top');

  return (
    <Stack>
      <SegmentedControl
        data={['inline', 'top', 'bottom']}
        value={position}
        onChange={(value) => setPosition(value as Position)}
      />
      {/* A transformed box contains fixed children: top and bottom stay in this frame */}
      <Box
        h={200}
        bd="1px solid var(--mantine-color-default-border)"
        style={{ borderRadius: 'var(--mantine-radius-md)', overflow: 'hidden', transform: 'translateZ(0)' }}
      >
        <DynamicIsland activity="Recording" position={position}>
          <DynamicIsland.Compact
            leading={<Box w={10} h={10} bg="red.6" style={{ borderRadius: '50%' }} />}
            trailing={<b>0:42</b>}
          >
            Recording
          </DynamicIsland.Compact>
        </DynamicIsland>
      </Box>
    </Stack>
  );
}
`;

type Position = 'inline' | 'top' | 'bottom';

function Demo() {
  const [position, setPosition] = useState<Position>('top');

  return (
    <Stack>
      <SegmentedControl
        data={['inline', 'top', 'bottom']}
        value={position}
        onChange={(value) => setPosition(value as Position)}
      />
      {/* A transformed box contains fixed children: top and bottom stay in this frame */}
      <Box
        h={200}
        bd="1px solid var(--mantine-color-default-border)"
        style={{
          borderRadius: 'var(--mantine-radius-md)',
          overflow: 'hidden',
          transform: 'translateZ(0)',
        }}
      >
        <DynamicIsland activity="Recording" position={position}>
          <DynamicIsland.Compact
            leading={<Box w={10} h={10} bg="red.6" style={{ borderRadius: '50%' }} />}
            trailing={<b>0:42</b>}
          >
            Recording
          </DynamicIsland.Compact>
        </DynamicIsland>
      </Box>
    </Stack>
  );
}

export const position: MantineDemo = {
  type: 'code',
  component: Demo,
  code,
  defaultExpanded: false,
};
