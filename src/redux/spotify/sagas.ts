import { select } from 'redux-saga/effects';
import axios, { AxiosRequestConfig } from 'axios';

import store from '../storeMain';
import storage from '../../main/src/Storage';
import { SCOPE } from './actionTypes';
import { nowPlaying } from './actions';
import { SpotifySetting } from '.';

export function* storageSave() {
  const store = yield select();
  storage.set(SCOPE, store[SCOPE]);
}

export function updateNowPlaying(instance: SpotifySetting) {
  const { accessToken } = instance;
  const config = {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    }
  } as AxiosRequestConfig;

  axios
    .get('https://api.spotify.com/v1/me/player/currently-playing', config)
    .then(response => {
      const { data } = response;
      const { item } = data;

      if (item && (item.artists && item.album.name && item.name)) {
        const currentlyPlaying = {
          ...instance,
          nowPlaying: {
            artist: item.artists[0].name,
            album: item.album.name,
            song: item.name,
            isPlaying: data.is_playing,
            progressMs: data.progress_ms,
            durationMs: item.duration_ms,
          },
        }

        store.dispatch(nowPlaying(currentlyPlaying))
      } else if (!data.is_playing) {
        const currentlyPlaying = {
          ...instance,
          nowPlaying: {
            artist: '',
            album: '',
            song: '',
            isPlaying: data.is_playing,
            progressMs: 0,
            durationMs: 0,
          },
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
