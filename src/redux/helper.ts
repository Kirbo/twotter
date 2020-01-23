import { Actions, ScopedActions } from 'twitcher';

import axios, { AxiosResponse, AxiosError } from 'axios';

const SCOPE_DELIMITER = '/';

export const scopeActions = (scope: string, actions: Actions): ScopedActions => (
  Object.keys(actions).reduce((scopedActions: ScopedActions, key: string) => {
    scopedActions[key] = `${scope}${SCOPE_DELIMITER}${actions[key]}`;
    return scopedActions;
  }, {})
);

export const callApi = (endpoint: string) => (
  axios(endpoint)
    .then((response: AxiosResponse) => response)
    .catch((error: AxiosError) => error)
);
