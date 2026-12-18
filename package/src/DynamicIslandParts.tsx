import { Box, BoxProps, Factory, factory, useProps } from '@mantine/core';
import React from 'react';

export interface DynamicIslandCompactProps extends BoxProps {
  /** Icon or status on the leading edge */
  leading?: React.ReactNode;
  /** Label or progress on the trailing edge */
  trailing?: React.ReactNode;
  /** Optional center content */
  children?: React.ReactNode;
}
export type DynamicIslandCompactFactory = Factory<{
  props: DynamicIslandCompactProps;
  ref: HTMLDivElement;
  compound: true;
}>;
export const DynamicIslandCompact = factory<DynamicIslandCompactFactory>((props) => {
  const { leading, trailing, children, ...others } = useProps('DynamicIslandCompact', {}, props);
  return (
    <Box display="flex" w="100%" {...others}>
      {leading}
      {children}
      {trailing}
    </Box>
  );
});
DynamicIslandCompact.displayName = 'DynamicIslandCompact';
export * from './DynamicIslandExpanded';
export * from './DynamicIslandMinimal';
