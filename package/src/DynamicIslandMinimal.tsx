import { Box, BoxProps, Factory, factory, useProps } from '@mantine/core';
import React from 'react';

export interface DynamicIslandMinimalProps extends BoxProps {
  /** Short label or icon for the secondary bubble */
  children?: React.ReactNode;
}
export type DynamicIslandMinimalFactory = Factory<{
  props: DynamicIslandMinimalProps;
  ref: HTMLDivElement;
  compound: true;
}>;
export const DynamicIslandMinimal = factory<DynamicIslandMinimalFactory>((props) => (
  <Box {...useProps('DynamicIslandMinimal', {}, props)} />
));
DynamicIslandMinimal.displayName = 'DynamicIslandMinimal';
