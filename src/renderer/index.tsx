import React from 'react';
import { render as ReactDOMRender } from 'react-dom';
import electron from 'electron';

import store, { history } from '../redux/storeRenderer';
import App from './containers/App';

const { ipcRenderer } = electron;

// The mountpoint for this React application.
const mount = document.getElementById('app');

// Renders the entry component into the mountpoint.
const render = (Component: React.StatelessComponent<{ store: {}, history: {} }>) => {
  ReactDOMRender(<Component store={store} history={history} />, mount);
};

// Enable Hot Module Reload.
if (module.hot) {
  module.hot.accept('./containers/App', () => {
    const NextApp = require('./containers/App').default; // eslint-disable-line global-require
    render(NextApp);
  });

  module.hot.accept('../redux/rootReducer', () => {
    ipcRenderer.sendSync('renderer-reload');
    store.replaceReducer(require('../redux/rootReducer'));
  });
}

// Run render
render(App);
