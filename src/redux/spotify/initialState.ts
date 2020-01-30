import { SpotifyState } from '.';

import storage from '../../main/src/Storage';

const initial = {
  tokens: [],
  nowPlaying: [],
};
const initialState = {
  ...initial,
  ...storage.get('spotify', initial),
}

export default initialState as SpotifyState;
