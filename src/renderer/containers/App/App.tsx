import React from 'react';
import { Provider } from 'react-redux';
import { ConnectedRouter } from 'connected-react-router';

import '../../antd.less';

import AppContent from './AppContent';

const App: React.FunctionComponent<{store: any, history: any}> = ({ store, history }): JSX.Element => (
  <Provider store={store}>
    <ConnectedRouter history={history}>
      <AppContent />
    </ConnectedRouter>
  </Provider>
);

export default App;
