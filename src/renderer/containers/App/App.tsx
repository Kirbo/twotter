import React from 'react';
import { Provider } from 'react-redux';
import { Switch, Route } from 'react-router';
import { ConnectedRouter } from 'connected-react-router';

import '../../antd.less';

import AppLayout from '../../components/AppLayout';
import NowPlaying from '../NowPlaying';

const App: React.FunctionComponent<{ store: any, history: any }> = ({ store, history }): JSX.Element => (
  <Provider store={store}>
    <ConnectedRouter history={history}>
      <Switch>
        <Route key='component-now-playing' path='/overlay/now-playing' component={NowPlaying} />
        <Route render={() => <AppLayout />} />
      </Switch>
    </ConnectedRouter>
  </Provider>
);

export default App;
