import { DynamicIsland, dynamicIsland, useDynamicIsland } from '@gfazioli/mantine-dynamic-island';
import { AppShell, Avatar, Burger, Button, Group, Progress, Text } from '@mantine/core';
import { MantineDemo } from '@mantinex/demo';
import { IconCheck, IconCloudUpload, IconLink } from '@tabler/icons-react';
import { useEffect, useState } from 'react';

const code = `
import { DynamicIsland, dynamicIsland, useDynamicIsland } from '@gfazioli/mantine-dynamic-island';
import { AppShell, Avatar, Burger, Button, Group, Progress, Text } from '@mantine/core';
import { IconCheck, IconCloudUpload, IconLink } from '@tabler/icons-react';
import { useEffect, useState } from 'react';

const timers = new Map<string, ReturnType<typeof setTimeout>>();

// A short alert, from any event handler: an activity with no card that leaves after two seconds
function flash(id: string, label: string, icon: React.ReactNode) {
  clearTimeout(timers.get(id));
  dynamicIsland.show(id, {
    label,
    compact: <DynamicIsland.Compact leading={icon}>{label}</DynamicIsland.Compact>,
  });
  timers.set(
    id,
    setTimeout(() => dynamicIsland.dismiss(id), 2000)
  );
}

function sync(percent: number) {
  return {
    label: \`Sync \${percent}%\`,
    compact: (
      <DynamicIsland.Compact leading={<IconCloudUpload size={16} />} trailing={<b>{percent}%</b>}>
        Syncing
      </DynamicIsland.Compact>
    ),
    expanded: (
      <>
        <Text fw={700}>Syncing 12 notes</Text>
        <Text fz="xs" opacity={0.7}>
          {percent}% done
        </Text>
        <Progress value={percent} color="teal.4" size={5} mt="md" />
      </>
    ),
    minimal: \`\${percent}%\`,
  };
}

function Demo() {
  // No controller: the island renders the app-wide queue, which any handler can reach
  const island = useDynamicIsland();
  const [percent, setPercent] = useState<number | null>(null);

  useEffect(() => {
    if (percent === null) return undefined;
    if (percent === 100) {
      dynamicIsland.dismiss('sync');
      flash('synced', 'Synced', <IconCheck size={16} />);
      setPercent(null);
      return undefined;
    }
    if (percent === 0) dynamicIsland.show('sync', sync(0));
    else dynamicIsland.update('sync', sync(percent));
    const timeout = setTimeout(() => setPercent(percent + 10), 500);
    return () => clearTimeout(timeout);
  }, [percent]);

  return (
    <AppShell mode="static" header={{ height: 56 }} padding="md">
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between" wrap="nowrap">
          <Group gap="xs" w={110} wrap="nowrap">
            <Burger size="sm" aria-label="Open the menu" />
            <Text fw={700}>Notes</Text>
          </Group>
          <DynamicIsland />
          <Group w={110} justify="flex-end">
            <Avatar size="sm" radius="xl" color="teal" />
          </Group>
        </Group>
      </AppShell.Header>
      <AppShell.Main>
        <Group justify="center" mt={100}>
          <Button variant="default" onClick={() => flash('saved', 'Saved', <IconCheck size={16} />)}>
            Save
          </Button>
          <Button
            variant="default"
            onClick={() => flash('copied', 'Link copied', <IconLink size={16} />)}
          >
            Copy link
          </Button>
          <Button disabled={percent !== null} onClick={() => setPercent(0)}>
            Sync
          </Button>
        </Group>
        <Text ta="center" fz="sm" opacity={0.7} mt="md">
          {island.activities.length} in the queue
        </Text>
      </AppShell.Main>
    </AppShell>
  );
}
`;

const timers = new Map<string, ReturnType<typeof setTimeout>>();

// A short alert, from any event handler: an activity with no card that leaves after two seconds
function flash(id: string, label: string, icon: React.ReactNode) {
  clearTimeout(timers.get(id));
  dynamicIsland.show(id, {
    label,
    compact: <DynamicIsland.Compact leading={icon}>{label}</DynamicIsland.Compact>,
  });
  timers.set(
    id,
    setTimeout(() => dynamicIsland.dismiss(id), 2000)
  );
}

function sync(percent: number) {
  return {
    label: `Sync ${percent}%`,
    compact: (
      <DynamicIsland.Compact leading={<IconCloudUpload size={16} />} trailing={<b>{percent}%</b>}>
        Syncing
      </DynamicIsland.Compact>
    ),
    expanded: (
      <>
        <Text fw={700}>Syncing 12 notes</Text>
        <Text fz="xs" opacity={0.7}>
          {percent}% done
        </Text>
        <Progress value={percent} color="teal.4" size={5} mt="md" />
      </>
    ),
    minimal: `${percent}%`,
  };
}

function Demo() {
  // No controller: the island renders the app-wide queue, which any handler can reach
  const island = useDynamicIsland();
  const [percent, setPercent] = useState<number | null>(null);

  useEffect(() => {
    if (percent === null) return undefined;
    if (percent === 100) {
      dynamicIsland.dismiss('sync');
      flash('synced', 'Synced', <IconCheck size={16} />);
      setPercent(null);
      return undefined;
    }
    if (percent === 0) dynamicIsland.show('sync', sync(0));
    else dynamicIsland.update('sync', sync(percent));
    const timeout = setTimeout(() => setPercent(percent + 10), 500);
    return () => clearTimeout(timeout);
  }, [percent]);

  return (
    <AppShell mode="static" header={{ height: 56 }} padding="md">
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between" wrap="nowrap">
          <Group gap="xs" w={110} wrap="nowrap">
            <Burger size="sm" aria-label="Open the menu" />
            <Text fw={700}>Notes</Text>
          </Group>
          <DynamicIsland />
          <Group w={110} justify="flex-end">
            <Avatar size="sm" radius="xl" color="teal" />
          </Group>
        </Group>
      </AppShell.Header>
      <AppShell.Main>
        <Group justify="center" mt={100}>
          <Button
            variant="default"
            onClick={() => flash('saved', 'Saved', <IconCheck size={16} />)}
          >
            Save
          </Button>
          <Button
            variant="default"
            onClick={() => flash('copied', 'Link copied', <IconLink size={16} />)}
          >
            Copy link
          </Button>
          <Button disabled={percent !== null} onClick={() => setPercent(0)}>
            Sync
          </Button>
        </Group>
        <Text ta="center" fz="sm" opacity={0.7} mt="md">
          {island.activities.length} in the queue
        </Text>
      </AppShell.Main>
    </AppShell>
  );
}

export const header: MantineDemo = {
  type: 'code',
  component: Demo,
  code,
  defaultExpanded: false,
};
