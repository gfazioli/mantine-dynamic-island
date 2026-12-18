import {
  createDynamicIsland,
  DynamicIsland,
  useDynamicIsland,
} from '@gfazioli/mantine-dynamic-island';
import {
  ActionIcon,
  Box,
  Button,
  Group,
  Loader,
  Progress,
  RingProgress,
  Skeleton,
  Stack,
  Text,
} from '@mantine/core';
import {
  IconClock,
  IconFileUpload,
  IconPlayerPauseFilled,
  IconPlayerPlayFilled,
  IconPlayerSkipBackFilled,
  IconPlayerSkipForwardFilled,
} from '@tabler/icons-react';
import { useEffect, useState } from 'react';
import classes from './ActivityGallery.module.css';

const tracks = ['Blue Hour', 'Night Drive', 'First Light'];
const labels = { agent: 'Agent run', music: 'Now playing', upload: 'Upload', timer: 'Timer' };
type Activity = keyof typeof labels;
const time = (n: number) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;

function Gauge({ value, timer = false }: { value: number; timer?: boolean }) {
  return (
    <RingProgress
      size={timer ? 36 : 26}
      thickness={3}
      rootColor="#ffffff30"
      roundCaps
      sections={[
        { value: timer ? (value / 60) * 100 : value, color: timer ? 'yellow.5' : 'blue.3' },
      ]}
      label={
        timer && (
          <Text ta="center" size="10px" fw={700} c="yellow.5">
            {value}
          </Text>
        )
      }
    />
  );
}
function Wave({ playing }: { playing: boolean }) {
  return (
    <span className={classes.wave} data-playing={playing || undefined}>
      <i />
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}
function Backdrop() {
  return (
    <div aria-hidden="true" className={classes.backdrop}>
      <Group
        h={62}
        px="md"
        wrap="nowrap"
        justify="space-between"
        style={{ borderBottom: '1px solid var(--mantine-color-default-border)' }}
      >
        <Group gap={12} wrap="nowrap">
          <Box w={26} h={26} bg="var(--mantine-color-text)" style={{ borderRadius: 8 }} />
          <Skeleton width={74} height={12} visibleFrom="md" animate={false} />
          <Skeleton width={54} height={12} visibleFrom="md" animate={false} />
        </Group>
        <Group gap={12} wrap="nowrap">
          <Skeleton width={90} height={12} visibleFrom="md" animate={false} />
          <Skeleton circle width={30} height={30} animate={false} />
        </Group>
      </Group>
      <div className={classes.grid}>
        {[0, 1, 2].map((n) => (
          <Stack
            key={n}
            gap="sm"
            p="md"
            style={{ border: '1px solid var(--mantine-color-default-border)', borderRadius: 14 }}
          >
            {[48, 88, 66, 76, 59].map((width, i) => (
              <Skeleton
                key={width}
                w={`${width}%`}
                height={i === n + 1 ? 38 : 11}
                animate={false}
              />
            ))}
          </Stack>
        ))}
      </div>
    </div>
  );
}

export function ActivityGallery() {
  const [controller] = useState(() =>
    createDynamicIsland([{ id: 'agent', label: labels.agent, compact: '42/118 tests' }])
  );
  const { activities } = useDynamicIsland(controller);
  const [elapsed, setElapsed] = useState(0);
  const [seconds, setSeconds] = useState(25);
  const [track, setTrack] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(72);
  const active = activities[0]?.id;
  const hasTimer = activities.some((item) => item.id === 'timer');
  const hasMusic = activities.some((item) => item.id === 'music');
  const tests = (42 + elapsed * 2) % 119;
  const percent = (64 + elapsed * 3) % 101;

  useEffect(() => {
    if (!active) return undefined;
    const id = setInterval(() => {
      setElapsed((n) => n + 1);
      if (hasTimer) setSeconds((n) => (n > 1 ? n - 1 : 60));
      if (hasMusic && playing) setProgress((n) => (n + 1) % 223);
    }, 1000);
    return () => clearInterval(id);
  }, [active, hasTimer, hasMusic, playing]);

  useEffect(() => {
    const spinner = <Loader size={18} color="green.4" />;
    const cover = <Box className={classes.cover} />;
    const wave = <Wave playing={playing} />;
    const meter = <Gauge value={percent} />;
    const clock = <Gauge timer value={seconds} />;
    const skip = (direction: number) => {
      setTrack((n) => (n + direction + tracks.length) % tracks.length);
      setProgress(0);
    };
    controller.update('agent', {
      compact: (
        <DynamicIsland.Compact
          leading={spinner}
          trailing={<b style={{ color: '#51cf66' }}>{tests}/118 tests</b>}
        />
      ),
      minimal: spinner,
      expanded: (
        <Stack gap={10}>
          <Group gap="xs" wrap="nowrap">
            {spinner}
            <Box flex={1}>
              <b>Agent · refactor/auth</b>
              <Text size="xs" c="gray.5">
                3 files changed · {time(134 + elapsed)}
              </Text>
            </Box>
            <Button
              size="compact-xs"
              color="red"
              variant="light"
              radius="xl"
              onClick={() => controller.dismiss('agent')}
            >
              Stop
            </Button>
          </Group>
          <Stack gap={6} fz="xs">
            <span>✓　Read 14 files</span>
            <span>✓　Edited session.ts, guard.ts, login.tsx</span>
            <span>◌　Running tests　{tests} / 118</span>
          </Stack>
          <Progress value={(tests / 118) * 100} color="green.4" size={5} bg="#ffffff30" />
        </Stack>
      ),
    });
    controller.update('music', {
      compact: <DynamicIsland.Compact leading={cover} trailing={wave} />,
      minimal: cover,
      expanded: (
        <Stack gap="xs">
          <Group>
            <Box className={classes.cover} w={58} h={58} style={{ borderRadius: 14 }} />
            <Box flex={1}>
              <b>{tracks[track]}</b>
              <Text size="xs" c="gray.5">
                Nova Kline
              </Text>
            </Box>
            {wave}
          </Group>
          <Group gap={8} fz="xs">
            {time(progress)}
            <Progress
              value={(progress / 223) * 100}
              flex={1}
              size={5}
              color="white"
              bg="#ffffff30"
            />
            −{time(223 - progress)}
          </Group>
          <Group justify="center" gap="xl">
            <ActionIcon
              aria-label="Previous track"
              variant="transparent"
              color="white"
              onClick={() => skip(-1)}
            >
              <IconPlayerSkipBackFilled size={18} />
            </ActionIcon>
            <ActionIcon
              aria-label={playing ? 'Pause' : 'Play'}
              variant="transparent"
              color="white"
              onClick={() => setPlaying((p) => !p)}
            >
              {playing ? <IconPlayerPauseFilled /> : <IconPlayerPlayFilled />}
            </ActionIcon>
            <ActionIcon
              aria-label="Next track"
              variant="transparent"
              color="white"
              onClick={() => skip(1)}
            >
              <IconPlayerSkipForwardFilled size={18} />
            </ActionIcon>
          </Group>
        </Stack>
      ),
    });
    controller.update('upload', {
      compact: (
        <DynamicIsland.Compact
          leading={meter}
          trailing={<b style={{ color: '#74c0fc' }}>{percent}%</b>}
        />
      ),
      minimal: meter,
      expanded: (
        <Stack gap="md">
          <Group gap="xs" wrap="nowrap">
            <IconFileUpload color="#74c0fc" />
            <Box flex={1}>
              <b>Uploading 3 files</b>
              <Text size="xs" c="gray.5">
                design-tokens.zip · 48 MB
              </Text>
            </Box>
            <b>{percent}%</b>
          </Group>
          <Progress size={5} value={percent} color="blue.3" bg="#ffffff30" />
          <Group justify="flex-end" gap={8}>
            <Button
              size="compact-xs"
              radius="xl"
              variant="light"
              color="gray"
              onClick={controller.collapse}
            >
              Hide
            </Button>
            <Button
              size="compact-xs"
              radius="xl"
              variant="light"
              color="red"
              onClick={() => controller.dismiss('upload')}
            >
              Cancel
            </Button>
          </Group>
        </Stack>
      ),
    });
    controller.update('timer', {
      compact: <DynamicIsland.Compact leading={<IconClock size={18} />} trailing={time(seconds)} />,
      minimal: clock,
      expanded: (
        <Group justify="space-between">
          {clock}
          <b>Countdown · {time(seconds)}</b>
          <Button radius="xl" size="compact-xs" onClick={() => controller.dismiss('timer')}>
            Stop
          </Button>
        </Group>
      ),
    });
  }, [controller, active, hasTimer, elapsed, percent, playing, progress, seconds, tests, track]);

  function choose(name: Activity | 'idle') {
    controller.collapse();
    if (name === 'timer') {
      if (hasTimer) controller.dismiss('timer');
      else {
        if (!active) controller.show('agent', { label: labels.agent, compact: labels.agent });
        setSeconds(25);
        controller.show('timer', { label: labels.timer, compact: labels.timer });
      }
      return;
    }
    if (active === name) return;
    activities.forEach(({ id }) => {
      if (name === 'idle' || id !== 'timer') controller.dismiss(id);
    });
    if (name !== 'idle') {
      controller.show(name, { label: labels[name], compact: labels[name] });
      controller.promote(name);
    }
  }
  return (
    <div className={classes.stage}>
      <Backdrop />
      <DynamicIsland
        controller={controller}
        offset={13}
        compactWidth={active === 'music' ? 196 : active === 'upload' ? 206 : 232}
      />
      <Group justify="center" gap={6} px="xs" pb="md">
        {(['idle', 'agent', 'music', 'upload', 'timer'] as const).map((name) => {
          const selected = name === 'timer' ? hasTimer : (active ?? 'idle') === name;
          return (
            <Button
              key={name}
              size="compact-xs"
              radius="xl"
              variant={selected ? 'filled' : 'default'}
              aria-pressed={selected}
              onClick={() => choose(name)}
            >
              {name === 'idle' ? 'Idle' : name === 'timer' ? '+ Timer (split)' : labels[name]}
            </Button>
          );
        })}
      </Group>
    </div>
  );
}
