# Mantine Dynamic Island Component

<img alt="Mantine Dynamic Island" src="https://github.com/gfazioli/mantine-dynamic-island/blob/master/logo.jpeg" />

<div align="center">

  [![NPM version](https://img.shields.io/npm/v/%40gfazioli%2Fmantine-dynamic-island?style=for-the-badge)](https://www.npmjs.com/package/@gfazioli/mantine-dynamic-island)
  [![NPM Downloads](https://img.shields.io/npm/dm/%40gfazioli%2Fmantine-dynamic-island?style=for-the-badge)](https://www.npmjs.com/package/@gfazioli/mantine-dynamic-island)
  [![NPM Downloads](https://img.shields.io/npm/dy/%40gfazioli%2Fmantine-dynamic-island?style=for-the-badge&label=%20&color=f90)](https://www.npmjs.com/package/@gfazioli/mantine-dynamic-island)
  ![NPM License](https://img.shields.io/npm/l/%40gfazioli%2Fmantine-dynamic-island?style=for-the-badge)

---

[<kbd> <br/> ❤️ If this component has been useful to you or your team, please consider becoming a sponsor <br/> </kbd>](https://github.com/sponsors/gfazioli?o=esc)  

</div>

## Overview

A Mantine activity pill inspired by Dynamic Island. Expand live progress into controls and keep a second activity visible in a separate bubble.

## Features

- Compact, expanded and minimal views with responsive sizing and Mantine Styles API.
- Spring motion, blur transitions and an SVG bubble split, with reduced motion support.
- Local JSX or a shared queue with show, update, dismiss, expand and collapse.
- Keyboard controls, live announcements, swipe dismissal and automatic collapse.

## Installation

```sh
npm install @gfazioli/mantine-dynamic-island
```

## Usage

```tsx
import '@mantine/core/styles.css';
import '@gfazioli/mantine-dynamic-island/styles.css';
import { DynamicIsland } from '@gfazioli/mantine-dynamic-island';

export function BuildStatus() {
  return (
    <DynamicIsland activity="Tests">
      <DynamicIsland.Compact leading="CI" trailing="42/118 tests" />
      <DynamicIsland.Expanded>Running tests on refactor/auth</DynamicIsland.Expanded>
    </DynamicIsland>
  );
}
```

## Documentation

[Interactive examples and API](docs/docs.mdx). For a local preview run `yarn install`, `yarn build`, `yarn docgen` and `yarn dev`.
