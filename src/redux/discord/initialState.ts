import { DiscordState } from '.';

import Storage from '../../main/src/Storage';

const initial = {
  tokens: [],
};
const initialState = {
  ...initial,
  ...Storage.get('discord', initial),
}

export default initialState as DiscordState;
