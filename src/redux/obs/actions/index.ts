import { ReduxActionUpdate } from 'twotter';

import * as connection from './connection';
import * as status from './status';
import * as scenes from './scenes';

import ACTION_TYPES from '../actionTypes';
import { OBSState } from '..';

const initial = (state: OBSState): ReduxActionUpdate => ({
  type: ACTION_TYPES.INITIAL,
  payload: { state },
});

export default {
  initial,
  ...connection,
  ...status,
  ...scenes,
};
