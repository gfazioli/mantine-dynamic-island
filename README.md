# Mantine Dynamic Island

<img alt="Mantine Dynamic Island" src="https://mantine-extensions.vercel.app/images/mantine-dynamic-island.jpeg" />

<div align="center">

  [![NPM version](https://img.shields.io/npm/v/%40gfazioli%2Fmantine-dynamic-island?style=for-the-badge)](https://www.npmjs.com/package/@gfazioli/mantine-dynamic-island)
  [![NPM Downloads](https://img.shields.io/npm/dm/%40gfazioli%2Fmantine-dynamic-island?style=for-the-badge)](https://www.npmjs.com/package/@gfazioli/mantine-dynamic-island)
  [![NPM Downloads](https://img.shields.io/npm/dy/%40gfazioli%2Fmantine-dynamic-island?style=for-the-badge&label=%20&color=f90)](https://www.npmjs.com/package/@gfazioli/mantine-dynamic-island)
  ![NPM License](https://img.shields.io/npm/l/%40gfazioli%2Fmantine-dynamic-island?style=for-the-badge)

---

[<kbd> <br/> ❤️ If this component has been useful to you or your team, please consider becoming a sponsor <br/> </kbd>](https://github.com/sponsors/gfazioli?o=esc)  

</div>

<div align="center">
  <p><img src="https://raw.githubusercontent.com/gfazioli/gfazioli/master/glancecard/mantine-dynamic-island.svg" width="880" alt="mantine-dynamic-island at a glance, refreshed daily: commits, releases, stars, issues and pull requests, a year of commit activity, the weekly rhythm, languages, latest commits and releases, contributors" /><br>
  <sub>Made with <a href="https://github.com/gfazioli/glancecard">glancecard</a> · refreshed daily</sub></p>
</div>

## Overview

This component is created on top of the [Mantine](https://mantine.dev/) library.
It requires **Mantine 9.x** and **React 19**.

[Mantine Dynamic Island](https://gfazioli.github.io/mantine-dynamic-island/) is a pill for the header of your app, inspired by Dynamic Island, that carries whatever is running: an upload, a timer, a track, a build, an agent. Press it and it swells into a card with the details and the controls; a second activity splits off the side as a bubble, and pressing the bubble brings it to the front. One controller drives the queue from anywhere in the app, like Mantine's `notifications.show`.

> [!note]
>
> → [Demo and Documentation](https://gfazioli.github.io/mantine-dynamic-island/) → [More Mantine Components](https://mantine-extensions.vercel.app/)

## Video tutorial

[![Add a live activity pill to your header | Mantine Extensions Tutorial 07](https://i.ytimg.com/vi/AOCLR3Cb9z8/maxresdefault.jpg)](https://www.youtube.com/watch?v=AOCLR3Cb9z8)

**Add a live activity pill to your header** (2:08): install Dynamic Island, put DynamicIsland in your header, show an activity from anywhere with dynamicIsland.show, update and dismiss it by its id, give it an expanded view, queue a second activity and see what Enter, Escape, Delete and reduced motion do. More in the [Mantine Extensions Tutorials](https://www.youtube.com/playlist?list=PLdYqZHmBU1Bk) playlist.

## Features

- 💊 **Three presentations**: `Compact` for the pill, with `leading`, a center that truncates and `trailing`; `Expanded` for the card, whose buttons and fields keep their own clicks; `Minimal` for the bubble
- 🌀 **Springs**: width, height and corners each spring to the new size, together, and keep their speed when interrupted; the content cross-fades with a blur, so text never reflows mid-morph
- 🫧 **A second activity as a bubble**: it pinches off the side of the pill, and pressing it brings that activity to the front
- 🗂️ **A queue with a controller**: `show`, `update`, `dismiss`, `promote`, `expand` and `collapse` from any component with `useDynamicIsland`, or outside React with `dynamicIsland`; `createDynamicIsland` for independent islands
- 📍 **Inline or fixed**: in the flow of an `AppShell.Header`, or fixed to the top or bottom of the viewport inside the safe area
- 📐 **Responsive sizes**: `size`, `compactWidth` and `expandedWidth` take breakpoint objects, written as CSS media queries with no re-render
- 👆 **Swipe to dismiss**, Delete or Backspace on the keyboard, and `autoCollapse` after a delay that updates do not restart
- ♿ **Accessible**: a real button with `aria-expanded`, Escape to collapse and return the focus, an inert closed card, a polite live region for the labels
- 🐢 **Reduced motion**: the system preference or `reducedMotion` jumps to the new size, with no blur
- 🎨 **Styles API**, `autoContrast` and **TypeScript** support, like every Mantine component

## Installation

```sh
npm install @gfazioli/mantine-dynamic-island
```
or 

```sh
yarn add @gfazioli/mantine-dynamic-island
```

After installation import package styles at the root of your application:

```tsx
import '@gfazioli/mantine-dynamic-island/styles.css';
```

## Usage

One activity in JSX:

```tsx
import { DynamicIsland } from '@gfazioli/mantine-dynamic-island';
import { Button, Loader, Text } from '@mantine/core';

function Demo() {
  return (
    <DynamicIsland activity="Running tests">
      <DynamicIsland.Compact leading={<Loader size={16} color="green.4" />} trailing="42/118">
        refactor/auth
      </DynamicIsland.Compact>
      <DynamicIsland.Expanded>
        <Text fw={700}>Running tests on refactor/auth</Text>
        <Button size="compact-xs" color="red" variant="light" mt="sm">
          Stop
        </Button>
      </DynamicIsland.Expanded>
    </DynamicIsland>
  );
}
```

Or a queue, filled from anywhere in the app:

```tsx
import { DynamicIsland, dynamicIsland } from '@gfazioli/mantine-dynamic-island';

function Header() {
  return <DynamicIsland />;
}

function startTimer() {
  dynamicIsland.show('timer', {
    label: 'Timer',
    compact: <DynamicIsland.Compact leading="⏱" trailing="25:00" />,
    expanded: <TimerControls />,
    minimal: '25',
  });
}
```

## Sponsor

<div align="center">

[<kbd> <br/> ❤️ If this component has been useful to you or your team, please consider becoming a sponsor <br/> </kbd>](https://github.com/sponsors/gfazioli?o=esc)

</div>

Your support helps me:

- Keep the project actively maintained with timely bug fixes and security updates	
- Add new features, improve performance, and refine the developer experience	
- Expand test coverage and documentation for smoother adoption	
- Ensure long‑term sustainability without relying on ad hoc free time	
- Prioritize community requests and roadmap items that matter most

Open source thrives when those who benefit can give back—even a small monthly contribution makes a real difference. Sponsorships help cover maintenance time, infrastructure, and the countless invisible tasks that keep a project healthy.

Your help truly matters.

💚 [Become a sponsor](https://github.com/sponsors/gfazioli?o=esc) today and help me keep this project reliable, up‑to‑date, and growing for everyone.
