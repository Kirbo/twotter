import { SpotifyState } from '.';

// import storage from '../../main/src/Storage';

const initial = {
  tokens: [],
  nowPlaying: [],
  interval: 1,
};
// const initialState = {
//   ...initial,
//   ...storage.get('spotify', initial),
// }

export default initial as SpotifyState;
