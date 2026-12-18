import { Box, BoxProps, Factory, factory, useProps } from '@mantine/core';
import React from 'react';

export interface DynamicIslandExpandedProps extends BoxProps {
  /** Details and interactive controls */
  children?: React.ReactNode;
}
export type DynamicIslandExpandedFactory = Factory<{
  props: DynamicIslandExpandedProps;
  ref: HTMLDivElement;
  compound: true;
}>;
export const DynamicIslandExpanded = factory<DynamicIslandExpandedFactory>((props) => (
  <Box {...useProps('DynamicIslandExpanded', {}, props)} />
));
DynamicIslandExpanded.displayName = 'DynamicIslandExpanded';
