import { useCallback, useRef } from 'react';
import { useSettingsStore } from '@/stores';

/**
 * Sound effect hook.
 *
 * Note: Audio playback requires expo-av. This hook provides the
 * interface and settings integration. To enable actual audio:
 *
 * 1. npx expo install expo-av
 * 2. Add sound files to assets/sounds/
 * 3. Uncomment the Audio.Sound loading below
 *
 * Currently falls back to no-op when expo-av is not installed.
 */

type SoundName = 'correct' | 'incorrect' | 'complete' | 'levelUp' | 'tick' | 'select';

// Sound file mapping — add actual require() paths when assets are added
const SOUND_MAP: Record<SoundName, null> = {
  correct: null,
  incorrect: null,
  complete: null,
  levelUp: null,
  tick: null,
  select: null,
};

export function useSound() {
  const soundEnabled = useSettingsStore((s) => s.soundEnabled);
  const loadedSounds = useRef<Map<string, unknown>>(new Map());

  const play = useCallback(
    async (name: SoundName) => {
      if (!soundEnabled) return;

      // Placeholder: integrate expo-av Audio.Sound here
      // Example:
      // const { Audio } = await import('expo-av');
      // const soundAsset = SOUND_MAP[name];
      // if (!soundAsset) return;
      //
      // let sound = loadedSounds.current.get(name);
      // if (!sound) {
      //   const { sound: loaded } = await Audio.Sound.createAsync(soundAsset);
      //   loadedSounds.current.set(name, loaded);
      //   sound = loaded;
      // }
      // await (sound as any).replayAsync();
    },
    [soundEnabled],
  );

  const cleanup = useCallback(async () => {
    // Unload all cached sounds on unmount
    // for (const sound of loadedSounds.current.values()) {
    //   await (sound as any).unloadAsync();
    // }
    loadedSounds.current.clear();
  }, []);

  return { play, cleanup, isEnabled: soundEnabled };
}
