import { Scene } from 'twitcher';

export interface IOBSState {
  streaming: boolean;
  recording: boolean;
  scenes: Scene[];
}

export type OBSState = IOBSState;

export * from './actions';
