import { all } from 'redux-saga/effects';

import {
  watchConnect,
  watchDisconnect,
  watchRequestScenes,
  watchSwitchScene,
  watchRequestStreamingStatus,
} from './obs/sagaWatchers';

export default function* root() {
  yield all([
    watchConnect(),
    watchDisconnect(),
    watchRequestScenes(),
    watchSwitchScene(),
    watchRequestStreamingStatus(),
  ]);
}
