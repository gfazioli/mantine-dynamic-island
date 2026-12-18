import { useSyncExternalStore, type ReactNode } from 'react';

export interface DynamicIslandActivity {
  /** Short accessible name. Update it for significant milestones, not every frame. */
  label: string;
  compact: ReactNode;
  expanded?: ReactNode;
  minimal?: ReactNode;
}

export type DynamicIslandEntry = DynamicIslandActivity & { id: string };
export interface DynamicIslandState {
  readonly activities: readonly DynamicIslandEntry[];
  readonly expanded: boolean;
}

const empty: DynamicIslandState = { activities: [], expanded: false };

/** Create one store per independent island, or per request when rendering on the server. */
export function createDynamicIsland(initial: readonly DynamicIslandEntry[] = []) {
  const serverState = initial.length ? { activities: initial, expanded: false } : empty;
  let state: DynamicIslandState = serverState;
  const listeners = new Set<() => void>();

  function commit(activities: readonly DynamicIslandEntry[], expanded = state.expanded) {
    const open = expanded && activities[0]?.expanded != null;
    if (activities === state.activities && open === state.expanded) return;
    state = { activities, expanded: open };
    listeners.forEach((notify) => notify());
  }

  return {
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    getSnapshot: () => state,
    getServerSnapshot: () => serverState,
    /** Append in arrival order. Showing an existing id replaces it in place. */
    show(id: string, activity: DynamicIslandActivity) {
      const list = [...state.activities];
      const index = list.findIndex((item) => item.id === id);
      list[index < 0 ? list.length : index] = { ...activity, id };
      commit(list);
    },
    update(id: string, patch: Partial<DynamicIslandActivity>) {
      const list = [...state.activities];
      const index = list.findIndex((item) => item.id === id);
      if (index < 0) return;
      list[index] = { ...list[index], ...patch, id };
      commit(list);
    },
    dismiss(id: string) {
      const list = state.activities.filter((item) => item.id !== id);
      if (list.length !== state.activities.length) {
        commit(list, state.activities[0]?.id !== id && state.expanded);
      }
    },
    promote(id: string) {
      const item = state.activities.find((entry) => entry.id === id);
      if (item && item !== state.activities[0]) {
        commit([item, ...state.activities.filter((entry) => entry !== item)], false);
      }
    },
    expand: () => commit(state.activities, true),
    collapse: () => commit(state.activities, false),
  };
}

export type DynamicIslandController = ReturnType<typeof createDynamicIsland>;
export const dynamicIsland = createDynamicIsland();

/** With no argument, use the app-wide controller shared by bare DynamicIsland hosts. */
export function useDynamicIsland(controller: DynamicIslandController = dynamicIsland) {
  const state = useSyncExternalStore(
    controller.subscribe,
    controller.getSnapshot,
    controller.getServerSnapshot
  );
  return { ...controller, ...state };
}
