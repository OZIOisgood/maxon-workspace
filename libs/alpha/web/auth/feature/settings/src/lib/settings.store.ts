import { withDevtools } from '@angular-architects/ngrx-toolkit';
import { computed } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';

interface SettingsState {
  selectedFile: File | null;
  previewAvatar: string | null;
  currentAvatar: string | null;
  isAvatarRemoved: boolean;
  isProcessingImage: boolean;
}

const settingsInitialState: SettingsState = {
  selectedFile: null,
  previewAvatar: null,
  currentAvatar: null,
  isAvatarRemoved: false,
  isProcessingImage: false,
};

export const SettingsStore = signalStore(
  { providedIn: 'root' },
  withState<SettingsState>(settingsInitialState),
  withComputed(({ previewAvatar, currentAvatar, isAvatarRemoved }) => ({
    displayAvatar: computed(() => {
      if (isAvatarRemoved()) {
        return null;
      }
      return previewAvatar() || currentAvatar();
    }),
    
    hasAvatarChanged: computed(() => {
      if (isAvatarRemoved() && currentAvatar()) {
        return true;
      }
      return previewAvatar() !== currentAvatar();
    }),
    
    avatarForUpdate: computed(() => {
      if (isAvatarRemoved()) {
        return null;
      }
      return previewAvatar();
    }),
  })),
  withMethods((store) => ({
    
    initializeAvatar(currentAvatar: string | null) {
      patchState(store, {
        currentAvatar,
        previewAvatar: currentAvatar,
        isAvatarRemoved: false,
        selectedFile: null,
        isProcessingImage: false,
      });
    },

    setProcessingImage(isProcessing: boolean) {
      patchState(store, {
        isProcessingImage: isProcessing,
      });
    },

    setPreviewAvatar(previewAvatar: string | null) {
      patchState(store, {
        previewAvatar,
        isAvatarRemoved: false,
        isProcessingImage: false,
      });
    },

    setSelectedFile(file: File | null) {
      patchState(store, {
        selectedFile: file,
        isProcessingImage: true,
      });
    },

    removeAvatar() {
      patchState(store, {
        selectedFile: null,
        previewAvatar: null,
        isAvatarRemoved: true,
        isProcessingImage: false,
      });
    },

    reset() {
      patchState(store, settingsInitialState);
    },
  })),
  withDevtools('settings'),
);
