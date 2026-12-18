import { useIsomorphicEffect } from '@mantine/hooks';
import { useRef } from 'react';

// Per channel: width, height, radius, split
const DAMPING = [23, 25, 30, 19];

// Measure the final layouts, never the moving clip. Retarget without restarting velocity.
// `corner` only re-measures when the radius prop changes: the computed style already resolves it.
export function useIslandMotion(
  open: boolean,
  split: boolean,
  reduced: boolean,
  corner?: number | string
) {
  const root = useRef<HTMLDivElement>(null);
  const compact = useRef<HTMLDivElement>(null);
  const expanded = useRef<HTMLDivElement>(null);
  const motion = useRef<{ value: number[]; velocity: number[] } | null>(null);

  useIsomorphicEffect(() => {
    const host = root.current!;
    const small = compact.current!;
    const large = expanded.current!;
    let frame = 0;
    let last = 0;
    let target: number[];

    function paint([width, height, radius, separation]: number[]) {
      host.style.setProperty('--di-w', `${width}px`);
      host.style.setProperty('--di-h', `${height}px`);
      host.style.setProperty('--di-r', `${Math.max(0, radius)}px`);
      host.style.setProperty('--di-split', String(Math.max(0, separation)));
    }

    function tick(now: number) {
      frame = 0;
      const { value, velocity } = motion.current!;
      const dt = Math.min(0.064, (now - last) / 1000);
      last = now;
      const steps = Math.max(1, Math.ceil(dt * 120));
      const h = dt / steps;
      let moving = false;
      target.forEach((goal, i) => {
        const stiffness = i === 3 ? 240 : 300;
        const damping = DAMPING[i];
        for (let n = 0; n < steps; n += 1) {
          velocity[i] += ((goal - value[i]) * stiffness - velocity[i] * damping) * h;
          value[i] += velocity[i] * h;
        }
        const tolerance = i === 3 ? 0.001 : 0.05;
        if (Math.abs(goal - value[i]) < tolerance && Math.abs(velocity[i]) < tolerance * 10) {
          value[i] = goal;
          velocity[i] = 0;
        } else {
          moving = true;
        }
      });
      paint(value);
      if (moving) frame = requestAnimationFrame(tick);
    }

    function measure() {
      const view = open ? large : small;
      const radius = open
        ? parseFloat(getComputedStyle(large).borderTopLeftRadius)
        : small.offsetHeight / 2;
      target = [view.offsetWidth, view.offsetHeight, radius || 0, Number(split)];
      if (reduced || !motion.current || !motion.current.value[0]) {
        motion.current = { value: [...target], velocity: [0, 0, 0, 0] };
        paint(target);
      } else if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }

    measure();
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    observer?.observe(small);
    observer?.observe(large);
    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [open, split, reduced, corner]);

  return { root, compact, expanded };
}
