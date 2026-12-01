import { NativeEventEmitter } from 'react-native';

export type VolumeEvent = {
  /** Normalized volume, 0..1 */
  volume: number;
};

export interface ControlVolumeStatic {
  /** Current volume, normalized 0..1 */
  getVolume(): Promise<number>;
  /** Set volume, normalized 0..1 */
  change(value: number): void;
}

/** Emits `VolumeChanged` (payload: {@link VolumeEvent}) when hardware volume buttons are used. */
export const ControlVolumeEvents: NativeEventEmitter;

declare const ControlVolume: ControlVolumeStatic;
export default ControlVolume;
