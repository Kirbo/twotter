import axios, { AxiosError, AxiosResponse } from 'axios'
import { call, take } from 'redux-saga/effects'
import { Actions, ScopedActions } from 'twotter'

export const SCOPE_DELIMITER = '/'

export const scopeActions = (scope: string, actions: Actions): ScopedActions =>
  Object.keys(actions).reduce((scopedActions: ScopedActions, key: string) => {
    scopedActions[key] = `${scope}${SCOPE_DELIMITER}${actions[key]}`
    return scopedActions
  }, {})

export const callApi = (endpoint: string) =>
  axios(endpoint)
    .then((response: AxiosResponse) => response)
    .catch((error: AxiosError) => error)

function* takexSaga(scope: string) {
  let action
  const pattern = new RegExp(scope, 'gi')
  while (true) {
    action = yield take('*')
    if (pattern.test(action.type)) {
      break
    }
  }
  return action
}

export function takex(pattern: string) {
  return call(takexSaga, pattern)
}

export type ValueOf<T> = T[keyof T]
