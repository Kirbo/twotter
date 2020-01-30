import React from 'react';
import { Provider } from 'react-redux';
import { Switch, Route } from 'react-router';
import { render as ReactDOMRender } from 'react-dom';

import store from '../redux/storeRenderer';
import './antd.less';

import NowPlaying from './containers/NowPlaying';

// The mountpoint for this React application.
const mount = document.getElementById('app');

const Overlay = () => (
  <Provider store={store}>
    <Switch>
      <Route key='component-now-playing' path='/overlay/now-playing' component={NowPlaying} />
      <Route render={() => <NowPlaying />} />
    </Switch>
  </Provider>
);

ReactDOMRender(<Overlay />, mount);
