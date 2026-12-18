import { DynamicIsland } from '@gfazioli/mantine-dynamic-island';
import { MantineDemo } from '@mantinex/demo';
import { DynamicIslandStylesApi } from '../styles-api/DynamicIsland.styles-api';

const code = `
import { DynamicIsland } from '@gfazioli/mantine-dynamic-island';

function Demo() {
  return (
    <DynamicIsland activity="Build"{{props}}>
      <DynamicIsland.Compact leading="CI" trailing="42/118">
        refactor/auth
      </DynamicIsland.Compact>
      <DynamicIsland.Expanded>Running tests on refactor/auth</DynamicIsland.Expanded>
      <DynamicIsland.Minimal>25</DynamicIsland.Minimal>
    </DynamicIsland>
  );
}
`;

function Demo(props: any) {
  return (
    <DynamicIsland activity="Build" {...props}>
      <DynamicIsland.Compact leading="CI" trailing="42/118">
        refactor/auth
      </DynamicIsland.Compact>
      <DynamicIsland.Expanded>Running tests on refactor/auth</DynamicIsland.Expanded>
      <DynamicIsland.Minimal>25</DynamicIsland.Minimal>
    </DynamicIsland>
  );
}

export const stylesApi: MantineDemo = {
  type: 'styles-api',
  data: DynamicIslandStylesApi,
  component: Demo,
  code,
  minHeight: 160,
};
