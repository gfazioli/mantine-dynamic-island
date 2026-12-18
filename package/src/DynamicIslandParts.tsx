import {
  Box,
  BoxProps,
  CompoundStylesApiProps,
  ElementProps,
  Factory,
  factory,
  useProps,
} from '@mantine/core';
import React from 'react';
import { useDynamicIslandContext } from './DynamicIsland.context';

export type DynamicIslandCompactStylesNames = 'summary' | 'leading' | 'body' | 'trailing';

export interface DynamicIslandCompactProps
  extends BoxProps, CompoundStylesApiProps<DynamicIslandCompactFactory>, ElementProps<'div'> {
  /** Icon or status on the leading edge */
  leading?: React.ReactNode;
  /** Label or progress on the trailing edge */
  trailing?: React.ReactNode;
  /** Optional center content, truncated when space runs out */
  children?: React.ReactNode;
}
export type DynamicIslandCompactFactory = Factory<{
  props: DynamicIslandCompactProps;
  ref: HTMLDivElement;
  stylesNames: DynamicIslandCompactStylesNames;
  compound: true;
}>;
export const DynamicIslandCompact = factory<DynamicIslandCompactFactory>((props) => {
  const { leading, trailing, children, className, style, classNames, styles, vars, ...others } =
    useProps('DynamicIslandCompact', null, props);
  const ctx = useDynamicIslandContext();
  const stylesApi = { classNames, styles };
  return (
    <Box {...ctx.getStyles('summary', { className, style, ...stylesApi })} {...others}>
      {leading != null && <div {...ctx.getStyles('leading', stylesApi)}>{leading}</div>}
      <div {...ctx.getStyles('body', stylesApi)}>{children}</div>
      {trailing != null && <div {...ctx.getStyles('trailing', stylesApi)}>{trailing}</div>}
    </Box>
  );
});
DynamicIslandCompact.displayName = 'DynamicIslandCompact';
export * from './DynamicIslandExpanded';
export * from './DynamicIslandMinimal';
