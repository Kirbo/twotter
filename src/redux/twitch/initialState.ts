import { TwitchState } from '.';

import Storage from '../../main/src/Storage';

const initial = {
  tokens: [],
};
const initialState = {
  ...initial,
  ...Storage.get('twitch', initial),
}

export default initialState as TwitchState;
