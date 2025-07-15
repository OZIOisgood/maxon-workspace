import { withDevtools } from '@angular-architects/ngrx-toolkit';
import { computed } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
import { ProgressBarState } from './progress-bar.model';

const initialState: ProgressBarState = {
  stack: [],
};

export const ProgressBarStore = signalStore(
  { providedIn: 'root' },
  withState<ProgressBarState>(initialState),

  withComputed(store => ({
    /** derived state — bar is shown if the stack is not empty */
    $isLoading: computed(() => store.stack().length > 0),
  })),

  /* methods */
  withMethods((store) => ({
    /**
     * Push the given ID onto the stack (duplicates are ignored).
     * Call this when an async task starts.
     */
    show(id: string): void {
      patchState(store, (state) =>
        state.stack.includes(id)
          ? state // already present – no change
          : { stack: [...state.stack, id] }
      );
    },

    /**
     * Pop the given ID off the stack.
     * Call this when the async task finishes (success or error).
     */
    hide(id: string): void {
      patchState(store, (state) => ({
        stack: state.stack.filter((x) => x !== id),
      }));
    },

    /** Force-clear the stack (useful for global error handling, route changes, etc.). */
    reset(): void {
      patchState(store, initialState);
    },
  })),

  /* DevTools entry will appear as “progress-bar” */
  withDevtools('progress-bar')
);