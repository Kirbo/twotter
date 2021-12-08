import React from 'react';
import { render as ReactDOMRender } from 'react-dom';

import store, { history } from '../redux/storeOverlay';
import Overlay from './containers/Overlay';

// The mountpoint for this React application.
const mount = document.getElementById('app');

// Renders the entry component into the mountpoint.
const render = (
  Component: React.StatelessComponent<{ store: {}; history: {} }>
) => {
  ReactDOMRender(<Component store={store} history={history} />, mount);
};

// Enable Hot Module Reload.
if (module.hot) {
  module.hot.accept('./containers/Overlay', () => {
    const NextOverlay = require('./containers/Overlay').default; // eslint-disable-line global-require
    render(NextOverlay);
  });
}

// Run render
render(Overlay);
