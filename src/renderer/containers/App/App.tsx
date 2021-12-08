import React from 'react';
import { Provider } from 'react-redux';
import { Switch, Route } from 'react-router';
import { ConnectedRouter } from 'connected-react-router';

import '../../antd.less';

import AppLayout from '../../components/AppLayout';

const App: React.FunctionComponent<{ store: any; history: any }> = ({
  store,
  history,
}): JSX.Element => (
  <Provider store={store}>
    <ConnectedRouter history={history}>
      <Switch>
        <Route render={() => <AppLayout />} />
      </Switch>
    </ConnectedRouter>
  </Provider>
);

export default App;
