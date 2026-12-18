import { createSafeContext, type GetStylesApi } from '@mantine/core';
import type { DynamicIslandFactory } from './DynamicIsland';

interface DynamicIslandContextValue {
  getStyles: GetStylesApi<DynamicIslandFactory>;
}

export const [DynamicIslandProvider, useDynamicIslandContext] =
  createSafeContext<DynamicIslandContextValue>(
    'DynamicIsland.Compact must be rendered inside a DynamicIsland'
  );
