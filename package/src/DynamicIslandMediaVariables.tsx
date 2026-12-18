import {
  filterProps,
  getBaseValue,
  getSortedBreakpoints,
  InlineStyles,
  keys,
  rem,
  StyleProp,
  useMantineTheme,
} from '@mantine/core';
import React from 'react';

type Length = StyleProp<number | string>;
export interface DynamicIslandDimensions {
  /** Compact pill width, in px or CSS units */
  compactWidth?: Length;
  /** Expanded card width, in px or CSS units */
  expandedWidth?: Length;
  /** Compact height and secondary bubble diameter */
  size?: Length;
}

export function DynamicIslandMediaVariables({
  selector,
  size,
  compactWidth,
  expandedWidth,
}: DynamicIslandDimensions & { selector: string }) {
  const { breakpoints } = useMantineTheme();
  const variables = (key?: keyof typeof breakpoints) => {
    const length = (input?: Length) => {
      const value = key
        ? typeof input === 'object'
          ? input[key]
          : undefined
        : getBaseValue(input);
      return value == null ? undefined : rem(value);
    };
    return filterProps({
      '--di-size': length(size),
      '--di-compact-width': length(compactWidth),
      '--di-expanded-width': length(expandedWidth),
    }) as React.CSSProperties;
  };
  const media = getSortedBreakpoints(keys(breakpoints), breakpoints)
    .map(({ value }) => ({ query: `(min-width: ${breakpoints[value]})`, styles: variables(value) }))
    .filter(({ styles }) => keys(styles).length > 0);
  return <InlineStyles selector={selector} styles={variables()} media={media} />;
}
