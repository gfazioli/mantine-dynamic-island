import {
  Box,
  BoxProps,
  createVarsResolver,
  ElementProps,
  Factory,
  factory,
  getAutoContrastValue,
  getContrastColor,
  getRadius,
  getThemeColor,
  MantineColor,
  MantineRadius,
  rem,
  StylesApiProps,
  useProps,
  useRandomClassName,
  useStyles,
  VisuallyHidden,
} from '@mantine/core';
import { useMergedRef, useReducedMotion } from '@mantine/hooks';
import React, { Children, isValidElement, useEffect, useId, useRef, useState } from 'react';
import { DynamicIslandProvider } from './DynamicIsland.context';
import {
  DynamicIslandDimensions,
  DynamicIslandMediaVariables,
} from './DynamicIslandMediaVariables';
import {
  DynamicIslandCompact,
  DynamicIslandExpanded,
  DynamicIslandMinimal,
} from './DynamicIslandParts';
import { DynamicIslandController, useDynamicIsland } from './use-dynamic-island';
import { useIslandMotion } from './use-island-motion';
import classes from './DynamicIsland.module.css';

export type DynamicIslandStylesNames =
  | 'root'
  | 'shapes'
  | 'pill'
  | 'bubble'
  | 'clip'
  | 'toggle'
  | 'content'
  | 'compact'
  | 'summary'
  | 'leading'
  | 'body'
  | 'trailing'
  | 'expanded'
  | 'minimal';
export type DynamicIslandCssVariables = {
  root:
    | '--di-color'
    | '--di-text'
    | '--di-radius'
    | '--di-size'
    | '--di-compact-width'
    | '--di-expanded-width'
    | '--di-offset';
};

export interface DynamicIslandProps
  extends
    BoxProps,
    DynamicIslandDimensions,
    StylesApiProps<DynamicIslandFactory>,
    ElementProps<'div', 'color' | 'onChange'> {
  /** Shared queue. Omit the children to render its first two activities. */
  controller?: DynamicIslandController;
  /** Label and identity for a declarative activity. Pass null for the idle pill. */
  activity?: string | null;
  /** Controlled disclosure state */
  expanded?: boolean;
  /** Initial disclosure state for declarative activities */
  defaultExpanded?: boolean;
  /** Called when the user requests a change to the disclosure state */
  onExpandedChange?: (expanded: boolean) => void;
  /** Called when a horizontal swipe dismisses the front activity */
  onDismiss?: (id: string) => void;
  /** Label of a declarative secondary bubble */
  minimalLabel?: string;
  /** Action of a declarative secondary bubble */
  onMinimalClick?: () => void;
  /** Anchor to the parent or fix to a viewport edge */
  position?: 'inline' | 'top' | 'bottom';
  /** Distance from the anchor edge */
  offset?: number | string;
  /** Background of both shapes, `#000` by default */
  color?: MantineColor;
  /** Pick black or white text for the `color` background, white by default */
  autoContrast?: boolean;
  /** Corner radius of the expanded card, a theme radius or a number in px, `38` by default */
  radius?: MantineRadius | number;
  /** Collapse after this many milliseconds. Disabled by default. */
  autoCollapse?: number;
  /** Allow horizontal swipes to dismiss the front activity */
  swipeToDismiss?: boolean;
  /** Disable spring and blur transitions, in addition to the OS preference */
  reducedMotion?: boolean;
}

export type DynamicIslandFactory = Factory<{
  props: DynamicIslandProps;
  ref: HTMLDivElement;
  stylesNames: DynamicIslandStylesNames;
  vars: DynamicIslandCssVariables;
  staticComponents: {
    Compact: typeof DynamicIslandCompact;
    Expanded: typeof DynamicIslandExpanded;
    Minimal: typeof DynamicIslandMinimal;
  };
}>;
const defaultProps: Partial<DynamicIslandProps> = {
  color: '#000',
  radius: 38,
  position: 'inline',
  swipeToDismiss: true,
  minimalLabel: 'Secondary activity',
};
const varsResolver = createVarsResolver<DynamicIslandFactory>(
  (theme, { color, autoContrast, radius, offset, position }) => ({
    root: {
      // InlineStyles owns these values so media queries can override the base.
      '--di-compact-width': undefined,
      '--di-expanded-width': undefined,
      '--di-size': undefined,
      '--di-color': getThemeColor(color, theme),
      '--di-text': getAutoContrastValue(autoContrast, theme)
        ? getContrastColor({ color, theme, autoContrast: true })
        : undefined,
      '--di-radius': getRadius(radius),
      '--di-offset': rem(offset ?? (position === 'inline' ? 0 : 12)),
    },
  })
);

// Elements that keep their own clicks and drags inside the card
const interactive = [
  'a',
  'button',
  'input',
  'label',
  'select',
  'summary',
  'textarea',
  '[contenteditable]',
  '[tabindex]',
  ...[
    'button',
    'checkbox',
    'combobox',
    'link',
    'menuitem',
    'option',
    'radio',
    'slider',
    'switch',
    'tab',
  ].map((role) => `[role="${role}"]`),
].join(', ');

export const DynamicIsland = factory<DynamicIslandFactory>((input) => {
  const props = useProps('DynamicIsland', defaultProps, input);
  const {
    ref,
    children,
    controller,
    activity,
    expanded,
    defaultExpanded,
    onExpandedChange,
    onDismiss,
    minimalLabel,
    onMinimalClick,
    autoCollapse,
    swipeToDismiss,
    reducedMotion,
    position,
    compactWidth,
    expandedWidth,
    size,
    color,
    autoContrast,
    radius,
    offset,
    className,
    classNames,
    style,
    styles,
    unstyled,
    vars,
    attributes,
    mod,
    onKeyDown,
    ...others
  } = props;
  const getStyles = useStyles<DynamicIslandFactory>({
    name: 'DynamicIsland',
    props,
    classes,
    className,
    classNames,
    style,
    styles,
    unstyled,
    vars,
    varsResolver,
    attributes,
  });
  const scope = useRandomClassName();
  const uid = useId().replace(/:/g, '');
  const filterId = `di-goo-${uid}`;
  const panelId = `di-panel-${uid}`;
  const queue = useDynamicIsland(controller);
  const local = children !== undefined || activity !== undefined;
  const parts = Children.toArray(children);
  const part = (type: React.ElementType) =>
    parts.find((child) => isValidElement(child) && child.type === type);
  const name = activity ?? 'Activity';
  const declared =
    activity === null
      ? undefined
      : {
          id: name,
          label: name,
          compact: part(DynamicIslandCompact),
          expanded: part(DynamicIslandExpanded),
        };
  const current = local ? declared : queue.activities[0];
  const next = local ? undefined : queue.activities[1];
  const minimal = local ? part(DynamicIslandMinimal) : (next?.minimal ?? next?.label.slice(0, 1));
  const minimalName = local ? minimalLabel : next?.label;
  const [uncontrolled, setUncontrolled] = useState(defaultExpanded ?? false);
  const expandable = current?.expanded != null;
  const open = expandable && (expanded ?? (local ? uncontrolled : queue.expanded));
  const split = !!current && !open && minimal != null;
  const prefersReduced = useReducedMotion();
  const reduced = !!(reducedMotion || prefersReduced);
  const motion = useIslandMotion(open, split, reduced, radius);
  const mergedRef = useMergedRef(ref, motion.root);
  const toggle = useRef<HTMLButtonElement>(null);
  const clip = useRef<HTMLDivElement>(null);
  const dismissible = !!current && (!local || !!onDismiss);
  const swipe = useRef<{ id: number; x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const id = current?.id;

  function change(value: boolean) {
    if (expanded === undefined) {
      if (local) setUncontrolled(value);
      else if (value) queue.expand();
      else queue.collapse();
    }
    onExpandedChange?.(value);
  }

  // The pill takes the focus back: its toggle, or the window itself for an activity with no card
  // Only while the focus is still in the island, or was dropped on the body: never take it back
  // from wherever the user, or an onDismiss handler, has since moved it
  const focusPill = () => {
    const active = document.activeElement;
    if (active && active !== document.body && !motion.root.current?.contains(active)) return;
    (expandable ? toggle.current : clip.current)?.focus();
  };
  const focusPromoted = useRef(false);
  useEffect(() => {
    if (focusPromoted.current) {
      focusPill();
      focusPromoted.current = false;
    }
  }, [id, expandable]);

  const focusedPanel = useRef(false);
  useEffect(() => {
    if (!open && focusedPanel.current) {
      focusPill();
      focusedPanel.current = false;
    }
  }, [open]);
  const collapse = useRef(() => change(false));
  useEffect(() => {
    collapse.current = () => change(false);
  });
  useEffect(() => {
    if (!open || !autoCollapse || autoCollapse <= 0) return undefined;
    const timeout = setTimeout(() => collapse.current(), autoCollapse);
    return () => clearTimeout(timeout);
  }, [open, autoCollapse, id]);

  const onSurface = (target: EventTarget) => target === toggle.current || target === clip.current;
  // A control of the activity's content keeps its own clicks and drags: the nearest interactive
  // ancestor, inside the island's window and other than the pill itself
  const isControl = (target: EventTarget) => {
    const hit = (target as Element).closest?.(interactive);
    return !!hit && !onSurface(hit) && !!clip.current?.contains(hit);
  };

  function dismiss() {
    if (id == null) return;
    // Delete on the pill: keep the focus on the island once the next activity moves up
    focusPromoted.current = !!clip.current?.contains(document.activeElement);
    if (open) change(false);
    if (!local) queue.dismiss(id);
    onDismiss?.(id);
  }

  return (
    <DynamicIslandProvider value={{ getStyles }}>
      <Box
        {...getStyles('root', { className: scope })}
        {...others}
        ref={mergedRef}
        mod={[{ position, expanded: open, split, idle: !current, reduced }, mod]}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (event.defaultPrevented || !event.currentTarget.contains(event.target as Node)) return;
          // A combobox with its dropdown open marks its input, as Mantine's Modal expects: the first
          // Escape closes the dropdown only
          const ownEscape =
            (event.target as Element).getAttribute?.('data-mantine-stop-propagation') === 'true';
          if (event.key === 'Escape' && open && !ownEscape) {
            event.stopPropagation();
            change(false);
            toggle.current?.focus();
          } else if (
            (event.key === 'Delete' || event.key === 'Backspace') &&
            dismissible &&
            onSurface(event.target)
          ) {
            dismiss();
          }
        }}
      >
        <DynamicIslandMediaVariables
          selector={`.${scope}`}
          size={size}
          compactWidth={compactWidth}
          expandedWidth={expandedWidth}
        />
        <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
          <defs>
            <filter
              id={filterId}
              x="-60%"
              y="-50%"
              width="220%"
              height="200%"
              colorInterpolationFilters="sRGB"
            >
              <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
              <feColorMatrix
                in="blur"
                type="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10"
              />
            </filter>
          </defs>
        </svg>
        <Box
          {...getStyles('shapes')}
          aria-hidden="true"
          __vars={{ '--di-filter': `url(#${filterId})` }}
        >
          <div {...getStyles('bubble')} />
          <div {...getStyles('pill')} />
        </Box>
        <div
          {...getStyles('clip')}
          ref={clip}
          role={!expandable && current ? 'group' : undefined}
          aria-label={!expandable ? current?.label : undefined}
          tabIndex={!expandable && dismissible ? 0 : undefined}
          onPointerDown={(e) => {
            swiped.current = false;
            // A swipe dismisses from the closed pill only: on the open card a drag selects text
            if (
              !swipeToDismiss ||
              !dismissible ||
              open ||
              e.button !== 0 ||
              !e.currentTarget.contains(e.target as Node) ||
              isControl(e.target)
            ) {
              return;
            }
            swipe.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
            (e.target as Element).setPointerCapture?.(e.pointerId);
          }}
          onPointerCancel={() => {
            swipe.current = null;
          }}
          onPointerUp={(e) => {
            const start = swipe.current;
            swipe.current = null;
            if (!start || start.id !== e.pointerId) return;
            const dx = Math.abs(e.clientX - start.x);
            if (dx >= 48 && dx > Math.abs(e.clientY - start.y) * 1.5) {
              swiped.current = true;
              dismiss();
            }
          }}
          onClickCapture={(e) => {
            if (swiped.current && e.detail !== 0) {
              e.preventDefault();
              e.stopPropagation();
            }
            swiped.current = false;
          }}
        >
          <button
            type="button"
            {...getStyles('toggle')}
            ref={toggle}
            disabled={!expandable}
            aria-label={current?.label}
            aria-hidden={!expandable || undefined}
            aria-expanded={expandable ? open : undefined}
            aria-controls={expandable ? panelId : undefined}
            onClick={() => change(!open)}
          />
          <div {...getStyles('content')}>
            <div {...getStyles('compact')} ref={motion.compact} aria-hidden="true" inert>
              <React.Fragment key={id}>{current?.compact}</React.Fragment>
            </div>
            {/* The adjacent native toggle provides the keyboard action; controls inside the panel are independent. */}
            {/* oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
            <div
              {...getStyles('expanded')}
              id={panelId}
              ref={motion.expanded}
              onFocusCapture={() => {
                focusedPanel.current = true;
              }}
              onBlurCapture={() => {
                focusedPanel.current = false;
              }}
              aria-hidden={!open}
              inert={!open}
              onClick={(e) => {
                if (
                  !e.defaultPrevented &&
                  e.currentTarget.contains(e.target as Node) &&
                  // a drag that selected text ends in a click too: keep the card and the selection
                  window.getSelection()?.isCollapsed !== false &&
                  !isControl(e.target)
                ) {
                  change(false);
                  toggle.current?.focus();
                }
              }}
            >
              <React.Fragment key={id}>{current?.expanded}</React.Fragment>
            </div>
          </div>
        </div>
        <button
          type="button"
          {...getStyles('minimal')}
          disabled={!split || (local && !onMinimalClick)}
          aria-hidden={!split}
          aria-label={minimalName}
          onClick={() => {
            if (local) onMinimalClick?.();
            else if (next) {
              focusPromoted.current = true;
              queue.promote(next.id);
            }
          }}
        >
          {minimal}
        </button>
        <VisuallyHidden role="status" aria-live="polite" aria-atomic="true">
          {current?.label}
          {split && `, ${minimalName}`}
        </VisuallyHidden>
      </Box>
    </DynamicIslandProvider>
  );
});
DynamicIsland.classes = classes;
DynamicIsland.displayName = 'DynamicIsland';
DynamicIsland.Compact = DynamicIslandCompact;
DynamicIsland.Expanded = DynamicIslandExpanded;
DynamicIsland.Minimal = DynamicIslandMinimal;
