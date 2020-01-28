import { SpotifyState } from '.';

import Storage from '../../main/src/Storage';

const initial = {
  tokens: [],
};
const initialState = {
  ...initial,
  ...Storage.get('spotify', initial),
}

export default initialState as SpotifyState;
