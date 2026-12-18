import React from 'react';
import { DynamicIsland, createDynamicIsland } from './index';

export default { title: 'DynamicIsland' };
export function Compact() {
  return (
    <DynamicIsland activity="Build">
      <DynamicIsland.Compact leading="CI" trailing="42/118 tests" />
      <DynamicIsland.Expanded>Running unit tests</DynamicIsland.Expanded>
    </DynamicIsland>
  );
}
export function Queue() {
  const [controller] = React.useState(() =>
    createDynamicIsland([
      {
        id: 'upload',
        label: 'Upload',
        compact: '64% uploaded',
        expanded: 'design-tokens.zip · 48 MB',
        minimal: '64%',
      },
      {
        id: 'timer',
        label: 'Timer',
        compact: '25 seconds',
        expanded: 'Break in 25 seconds',
        minimal: '25',
      },
    ])
  );
  return (
    <DynamicIsland
      controller={controller}
      position="bottom"
      compactWidth={{ base: 165, sm: 206 }}
    />
  );
}
