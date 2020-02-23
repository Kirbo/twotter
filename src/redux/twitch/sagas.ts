import axios from 'axios';
import { select } from 'redux-saga/effects';

import log from '../../main/src/Logger';
import storage from '../../main/src/Storage';
import { SCOPE } from './actionTypes';

const api = 'https://api.twitch.tv/kraken';

export const generateConfig = (accessToken: string) => ({
  headers: {
    'Client-ID': process.env.TWITCH_OAUTH_CLIENT_ID,
    Authorization: `OAuth ${accessToken}`,
    Accept: 'application/vnd.twitchtv.v5+json',
  },
})

export function* storageSave() {
  const store = yield select();
  storage.set(SCOPE, store[SCOPE]);
}

export function* requestUpdateCategory(currentScene: string) {
  const { settings, twitch } = yield select();
  if (settings.scenes.find((s: any) => s.sceneName === currentScene)) {
    const { category, twitchId } = settings.scenes.find((s: any) => s.sceneName === currentScene) || {};
    const { accessToken, userId } = twitch.tokens.find((t: any) => t.id === twitchId) || {};

    const payload = {
      channel: {
        game: category
      },
    };

    const url = `${api}/channels/${userId}`;
    axios
      .put(url, payload, generateConfig(accessToken))
      .catch(error => {
        log.error(error);
      });
  }

}
