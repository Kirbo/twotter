import { all } from 'redux-saga/effects';

import {
  watchConnect,
  watchDisconnect,
  watchConnectionSetState,
  watchRequestScenes,
  watchSwitchScene,
  watchRequestStreamingStatus,
} from './obs/sagaWatchers';

export default function* root() {
  yield all([
    watchConnect(),
    watchDisconnect(),
    watchConnectionSetState(),
    watchRequestScenes(),
    watchSwitchScene(),
    watchRequestStreamingStatus(),
  ]);
}
