import { select } from 'redux-saga/effects';
import axios, { AxiosRequestConfig } from 'axios';
import moment from 'moment';

import store from '../storeMain';
import storage from '../../main/src/Storage';
import { SCOPE } from './actionTypes';
import { nowPlaying } from './actions';
import { SpotifySetting } from '.';

export function* storageSave() {
  const state = yield select();
  const save = state[SCOPE];
  delete save.nowPlaying;
  storage.set(SCOPE, save);
}

export function updateNowPlaying(instance: SpotifySetting) {
  const { accessToken, expires } = instance;
  const config = {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    }
  } as AxiosRequestConfig;

  if (moment(expires) < moment()) {
    return
  }

  axios
    .get('https://api.spotify.com/v1/me/player/currently-playing', config)
    .then(response => {
      const { data } = response;
      const { item } = data;

      if (item && (item.artists && item.album.name && item.name)) {
        const currentlyPlaying = {
          tokenId: instance.id,
          artist: item.artists[0].name,
          album: item.album.name,
          song: item.name,
          isPlaying: data.is_playing,
          progressMs: data.progress_ms,
          durationMs: item.duration_ms,
        }

        store.dispatch(nowPlaying(currentlyPlaying))
      } else if (!data.is_playing) {
        const currentlyPlaying = {
          tokenId: instance.id,
          artist: '',
          album: '',
          song: '',
          isPlaying: data.is_playing,
          progressMs: 0,
          durationMs: 0,
        }

        store.dispatch(nowPlaying(currentlyPlaying))
      }
    })
    .catch(error => {
      if (!error.code || (error.code && error.code !== 'ECANCELED')) {
        console.error('nowPlaying error', error);
      }
    })
}
