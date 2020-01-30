import React from 'react';
import { Provider } from 'react-redux';
import { ConnectedRouter } from 'connected-react-router';

import '../../antd.less';

import AppLayout from '../../components/AppLayout';

const App: React.FunctionComponent<{ store: any, history: any }> = ({ store, history }): JSX.Element => (
  <Provider store={store}>
    <ConnectedRouter history={history}>
      <AppLayout />
    </ConnectedRouter>
  </Provider>
);

export default App;
