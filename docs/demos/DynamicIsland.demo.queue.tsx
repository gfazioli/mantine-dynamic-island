import {
  createDynamicIsland,
  DynamicIsland,
  useDynamicIsland,
} from '@gfazioli/mantine-dynamic-island';
import { Button, Group, Progress, Stack, Text } from '@mantine/core';
import { MantineDemo } from '@mantinex/demo';
import { useState } from 'react';

const code = `
import {
  createDynamicIsland,
  DynamicIsland,
  useDynamicIsland,
} from '@gfazioli/mantine-dynamic-island';
import { Button, Group, Progress, Stack, Text } from '@mantine/core';
import { useState } from 'react';

function upload(percent: number) {
  return {
    label: \`Upload \${percent}%\`,
    compact: (
      <DynamicIsland.Compact leading="↑" trailing={<b>{percent}%</b>}>
        Uploading
      </DynamicIsland.Compact>
    ),
    expanded: (
      <>
        <Text fw={700}>Uploading design-tokens.zip</Text>
        <Text fz="xs" opacity={0.7}>48 MB · {percent}%</Text>
        <Progress value={percent} color="blue.4" size={5} mt="md" />
      </>
    ),
    minimal: \`\${percent}%\`,
  };
}

const timer = {
  label: 'Timer',
  compact: <DynamicIsland.Compact leading="⏱" trailing={<b>25:00</b>} />,
  expanded: <Text fw={700}>Focus session, 25 minutes</Text>,
  minimal: '25',
};

function Demo() {
  // One controller per island; omit it to share the app-wide one
  const [controller] = useState(() => createDynamicIsland());
  const island = useDynamicIsland(controller);
  const [percent, setPercent] = useState(0);
  const uploading = island.activities.some((item) => item.id === 'upload');

  return (
    <Stack align="center" gap="xl">
      <DynamicIsland controller={controller} />
      <Group justify="center">
        <Button
          onClick={() => {
            setPercent(0);
            island.show('upload', upload(0));
          }}
        >
          Start upload
        </Button>
        <Button
          disabled={!uploading}
          onClick={() => {
            const next = Math.min(100, percent + 25);
            setPercent(next);
            island.update('upload', upload(next));
          }}
        >
          +25%
        </Button>
        <Button onClick={() => island.show('timer', timer)}>Start timer</Button>
        <Button
          variant="default"
          disabled={!island.activities.length}
          onClick={() => island.dismiss(island.activities[0].id)}
        >
          Dismiss front
        </Button>
      </Group>
    </Stack>
  );
}
`;

function upload(percent: number) {
  return {
    label: `Upload ${percent}%`,
    compact: (
      <DynamicIsland.Compact leading="↑" trailing={<b>{percent}%</b>}>
        Uploading
      </DynamicIsland.Compact>
    ),
    expanded: (
      <>
        <Text fw={700}>Uploading design-tokens.zip</Text>
        <Text fz="xs" opacity={0.7}>
          48 MB · {percent}%
        </Text>
        <Progress value={percent} color="blue.4" size={5} mt="md" />
      </>
    ),
    minimal: `${percent}%`,
  };
}

const timer = {
  label: 'Timer',
  compact: <DynamicIsland.Compact leading="⏱" trailing={<b>25:00</b>} />,
  expanded: <Text fw={700}>Focus session, 25 minutes</Text>,
  minimal: '25',
};

function Demo() {
  // One controller per island; omit it to share the app-wide one
  const [controller] = useState(() => createDynamicIsland());
  const island = useDynamicIsland(controller);
  const [percent, setPercent] = useState(0);
  const uploading = island.activities.some((item) => item.id === 'upload');

  return (
    <Stack align="center" gap="xl">
      <DynamicIsland controller={controller} />
      <Group justify="center">
        <Button
          onClick={() => {
            setPercent(0);
            island.show('upload', upload(0));
          }}
        >
          Start upload
        </Button>
        <Button
          disabled={!uploading}
          onClick={() => {
            const next = Math.min(100, percent + 25);
            setPercent(next);
            island.update('upload', upload(next));
          }}
        >
          +25%
        </Button>
        <Button onClick={() => island.show('timer', timer)}>Start timer</Button>
        <Button
          variant="default"
          disabled={!island.activities.length}
          onClick={() => island.dismiss(island.activities[0].id)}
        >
          Dismiss front
        </Button>
      </Group>
    </Stack>
  );
}

export const queue: MantineDemo = {
  type: 'code',
  component: Demo,
  code,
  defaultExpanded: false,
  minHeight: 260,
};
