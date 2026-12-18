import {
  filterProps,
  getBaseValue,
  getSortedBreakpoints,
  InlineStyles,
  keys,
  MantineBreakpointsValues,
  rem,
  StyleProp,
  useMantineTheme,
} from '@mantine/core';
import React from 'react';

type Length = StyleProp<number | string>;
type Breakpoint = keyof MantineBreakpointsValues;
export interface DynamicIslandDimensions {
  /** Compact pill width, in px or CSS units */
  compactWidth?: Length;
  /** Expanded card width, in px or CSS units */
  expandedWidth?: Length;
  /** Compact height and secondary bubble diameter */
  size?: Length;
}

// The base value without a breakpoint, else only the value an object gives that breakpoint
function toLength(input: Length | undefined, breakpoint?: Breakpoint) {
  const value = breakpoint
    ? typeof input === 'object'
      ? input[breakpoint]
      : undefined
    : getBaseValue(input);
  return value == null ? undefined : rem(value);
}

export function DynamicIslandMediaVariables({
  selector,
  size,
  compactWidth,
  expandedWidth,
}: DynamicIslandDimensions & { selector: string }) {
  const { breakpoints } = useMantineTheme();
  if (size === undefined && compactWidth === undefined && expandedWidth === undefined) {
    return null;
  }
  const variables = (breakpoint?: Breakpoint) =>
    filterProps({
      '--di-size': toLength(size, breakpoint),
      '--di-compact-width': toLength(compactWidth, breakpoint),
      '--di-expanded-width': toLength(expandedWidth, breakpoint),
    }) as React.CSSProperties;
  const media = getSortedBreakpoints(keys(breakpoints), breakpoints)
    .map(({ value }) => ({ query: `(min-width: ${breakpoints[value]})`, styles: variables(value) }))
    .filter(({ styles }) => keys(styles).length > 0);
  return <InlineStyles selector={selector} styles={variables()} media={media} />;
}
