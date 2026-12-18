import { render, screen, userEvent } from '@mantine-tests/core';
import { act, fireEvent } from '@testing-library/react';
import React from 'react';
import { createDynamicIsland, DynamicIsland, dynamicIsland, useDynamicIsland } from './index';

const build = {
  id: 'build',
  label: 'Tests',
  compact: '42/118',
  expanded: 'Running tests',
  minimal: 'CI',
};
const timer = {
  id: 'timer',
  label: 'Timer',
  compact: '25 seconds',
  expanded: 'Time left',
  minimal: '25',
};
const views = [
  <DynamicIsland.Compact key="c" leading="CI" trailing="42/118" />,
  <DynamicIsland.Expanded key="e">
    <button type="button">Stop</button>
  </DynamicIsland.Expanded>,
];

describe('DynamicIsland', () => {
  it('focuses and dismisses a promoted summary without an expanded panel', async () => {
    const controller = createDynamicIsland([
      build,
      { id: 'job', label: 'Queued job', compact: 'Pending' },
    ]);
    render(<DynamicIsland controller={controller} />);
    fireEvent.click(screen.getByRole('button', { name: 'Queued job' }));
    expect(document.activeElement).toBe(screen.getByRole('group', { name: 'Queued job' }));
    await userEvent.keyboard('{Delete}');
    expect(controller.getSnapshot().activities).toEqual([build]);
  });
  it('forwards the ref and starts idle with no focusable disclosure', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<DynamicIsland ref={ref} controller={createDynamicIsland()} />);
    expect(ref.current?.hasAttribute('data-idle')).toBe(true);
    expect(screen.queryByRole('button')).toBeNull();
  });
  it('opens from the keyboard, keeps controls independent and restores focus on Escape', async () => {
    render(<DynamicIsland activity="Build">{views}</DynamicIsland>);
    const button = screen.getByRole('button', { name: 'Build' });
    expect(screen.queryByRole('button', { name: 'Stop' })).toBeNull();
    button.focus();
    await userEvent.keyboard('{Enter}');
    await userEvent.click(screen.getByRole('button', { name: 'Stop' }));
    expect(button.getAttribute('aria-expanded')).toBe('true');
    await userEvent.keyboard('{Escape}');
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(button);
  });
  it('respects controlled state and reports the requested change', () => {
    const change = jest.fn();
    render(
      <DynamicIsland expanded={false} onExpandedChange={change}>
        {views}
      </DynamicIsland>
    );
    const button = screen.getByRole('button');
    fireEvent.click(button);
    expect(change).toHaveBeenCalledWith(true);
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });
  it('supports minimal JSX, responsive sizes, reduced motion and bottom placement', () => {
    const click = jest.fn();
    const ref = React.createRef<HTMLDivElement>();
    render(
      <DynamicIsland
        ref={ref}
        position="bottom"
        size={{ base: 36, sm: 44 }}
        reducedMotion
        onMinimalClick={click}
        minimalLabel="Clock"
      >
        {views}
        <DynamicIsland.Minimal>25</DynamicIsland.Minimal>
      </DynamicIsland>
    );
    expect(ref.current?.getAttribute('data-position')).toBe('bottom');
    expect(ref.current?.hasAttribute('data-reduced')).toBe(true);
    expect(ref.current?.querySelector('style')?.textContent).toContain('min-width');
    fireEvent.click(screen.getByRole('button', { name: 'Clock' }));
    expect(click).toHaveBeenCalledTimes(1);
  });
  it('updates in place, promotes the bubble, hides it when open and advances FIFO', () => {
    const controller = createDynamicIsland();
    render(<DynamicIsland controller={controller} />);
    act(() => {
      controller.show('build', build);
      controller.show('timer', timer);
      controller.show('third', { label: 'Upload', compact: 'Upload' });
      controller.show('build', build);
      controller.update('missing', { label: 'Ignored' });
      controller.update('build', { compact: '80/118' });
    });
    expect(controller.getSnapshot().activities).toHaveLength(3);
    expect(screen.getByText('80/118')).toBeTruthy();
    expect(screen.getByRole('status').textContent).toBe('Tests, Timer');
    fireEvent.click(screen.getByRole('button', { name: 'Timer' }));
    expect(controller.getSnapshot().activities[0].id).toBe('timer');
    act(() => controller.expand());
    expect(screen.queryByRole('button', { name: 'Tests' })).toBeNull();
    act(() => controller.dismiss('timer'));
    expect(controller.getSnapshot().expanded).toBe(false);
    expect(screen.getByRole('status').textContent).toBe('Tests, Upload');
    fireEvent.keyDown(screen.getByRole('button', { name: 'Tests' }), { key: 'Delete' });
    expect(controller.getSnapshot().activities[0].id).toBe('third');
  });
  it('shares a default controller with distant callers without mixing independent stores', () => {
    function Sender() {
      const { show } = useDynamicIsland();
      return (
        <button type="button" onClick={() => show('build', build)}>
          Start
        </button>
      );
    }
    render(
      <>
        <Sender />
        <DynamicIsland />
        <DynamicIsland controller={createDynamicIsland()} />
      </>
    );
    fireEvent.click(screen.getByText('Start'));
    expect(screen.getAllByText('42/118')).toHaveLength(1);
    act(() => dynamicIsland.dismiss('build'));
    expect(screen.queryByText('42/118')).toBeNull();
  });
  it('auto-collapses without restarting the timeout on a progress update', () => {
    jest.useFakeTimers();
    try {
      const controller = createDynamicIsland([build]);
      render(<DynamicIsland controller={controller} autoCollapse={1000} />);
      act(() => controller.expand());
      act(() => jest.advanceTimersByTime(600));
      act(() => controller.update('build', { compact: '43/118' }));
      expect(controller.getSnapshot().expanded).toBe(true);
      act(() => jest.advanceTimersByTime(400));
      expect(controller.getSnapshot().expanded).toBe(false);
    } finally {
      jest.useRealTimers();
    }
  });
  it('distinguishes horizontal swipes from vertical scroll and suppresses the following click', () => {
    const controller = createDynamicIsland([build, timer]);
    const dismiss = jest.fn();
    render(<DynamicIsland controller={controller} onDismiss={dismiss} />);
    const button = screen.getByRole('button', { name: 'Tests' });
    const pointer = (type: string, x: number, y: number) =>
      fireEvent(button, new MouseEvent(type, { bubbles: true, clientX: x, clientY: y }));
    pointer('pointerdown', 0, 0);
    pointer('pointerup', 80, 110);
    expect(dismiss).not.toHaveBeenCalled();
    pointer('pointerdown', 0, 0);
    pointer('pointerup', 80, 2);
    fireEvent.click(button, { detail: 1 });
    expect(dismiss).toHaveBeenCalledWith('build');
    expect(controller.getSnapshot().expanded).toBe(false);
    expect(controller.getSnapshot().activities[0].id).toBe('timer');
  });
  it('keeps the compact slots apart and exposes them to the Styles API', () => {
    const { container } = render(
      <DynamicIsland activity="Export" classNames={{ leading: 'lead', trailing: 'trail' }}>
        <DynamicIsland.Compact leading="Export" trailing="64%">
          design-tokens.zip
        </DynamicIsland.Compact>
      </DynamicIsland>
    );
    const summary = container.querySelector('.mantine-DynamicIsland-summary');
    expect(summary?.children).toHaveLength(3);
    expect(container.querySelector('.lead')?.textContent).toBe('Export');
    expect(container.querySelector('.mantine-DynamicIsland-body')?.textContent).toBe(
      'design-tokens.zip'
    );
    expect(container.querySelector('.trail')?.textContent).toBe('64%');
  });
  it('picks a readable text color only with autoContrast, and takes theme radii', () => {
    const ref = React.createRef<HTMLDivElement>();
    const { rerender } = render(<DynamicIsland ref={ref} activity={null} color="yellow.3" />);
    expect(ref.current?.style.getPropertyValue('--di-text')).toBe('');
    rerender(<DynamicIsland ref={ref} activity={null} color="yellow.3" autoContrast radius="xl" />);
    expect(ref.current?.style.getPropertyValue('--di-text')).toBe('var(--mantine-color-black)');
    expect(ref.current?.style.getPropertyValue('--di-radius')).toBe('var(--mantine-radius-xl)');
    rerender(<DynamicIsland ref={ref} activity={null} color="dark.9" autoContrast />);
    expect(ref.current?.style.getPropertyValue('--di-text')).toBe('var(--mantine-color-white)');
  });
});
