import React from 'react';
import { Provider } from 'react-redux';
import { Switch, Route } from 'react-router';
import { ConnectedRouter } from 'connected-react-router';

import '../../antd.less';

import { GlobalStyles } from './Styled';
import NowPlaying from '../../containers/Overlay/NowPlaying';

const Overlay: React.FunctionComponent<{ store: any; history: any }> = ({
  store,
  history,
}): JSX.Element => (
  <Provider store={store}>
    <GlobalStyles />
    <ConnectedRouter history={history}>
      <Switch>
        <Route
          key="component-now-playing"
          path="/overlay/now-playing"
          component={NowPlaying}
        />
        <Route render={() => <NowPlaying />} />
      </Switch>
    </ConnectedRouter>
  </Provider>
);

export default Overlay;
