import { BrowserWindow } from 'electron';
import * as path from 'path';
import { format as formatUrl } from 'url';

import log from '../Logger';

import packageJson from '../../../../package.json';
import storage from '../Storage';
import constants from '../../constants';

let saveWindowSettingsTimeout: any = null;
let window: any = null;
let quit: boolean = false;

const isDevelopment = process.env.NODE_ENV !== 'production' || process.env.DEBUG_PROD === 'true';

const saveWindowSettings = (key: string = 'windowSettings', win: BrowserWindow) => () => {
  clearTimeout(saveWindowSettingsTimeout);
  saveWindowSettingsTimeout = setTimeout(async () => {
    const windowSettings = storage.get(key) || {} as any;
    const position = win.getPosition();
    const size = win.getSize();

    storage.set(key, {
      ...windowSettings,
      position,
      size,
    });
  }, 250);
};

export const createMainWindow = () => {
  const defaultWindowSettings = {
    position: [constants.position.default.x, constants.position.default.y],
    size: [constants.sizes.default.width, constants.sizes.default.height],
  };
  const windowSettings = storage.get('windowSettings', defaultWindowSettings) as any;

  const [x, y] = windowSettings.position;
  const [width, height] = windowSettings.size;

  window = new BrowserWindow({
    minWidth: constants.sizes.minimum.width,
    minHeight: constants.sizes.minimum.height,
    autoHideMenuBar: true,
    show: false,
    title: packageJson.productName,
    width,
    height,
    x,
    y,
    webPreferences: {
      nodeIntegration: true
    },
  });

  if (isDevelopment) {
    window.loadURL(`http://localhost:${process.env.ELECTRON_WEBPACK_WDS_PORT}`);
  } else {
    window.loadURL(formatUrl({
      pathname: path.join(__dirname, 'index.html'),
      protocol: 'file',
      slashes: true,
    }));
  }

  window
    .once('ready-to-show', async () => {
      window.show();
    })
    .on('move', saveWindowSettings('windowSettings', window))
    .on('resize', saveWindowSettings('windowSettings', window))
    .on('close', (event: Event) => {
      if (!quit) {
        event.preventDefault();
        window.hide();
        // if (isDevelopment) {
          window.webContents.closeDevTools();
        // }
      }
    })
    .on('closed', (event: Event) => {
      event.preventDefault();
      return false;
    });

  window.webContents.on('devtools-opened', () => {
    window.focus();
    setImmediate(() => {
      window.focus();
    });
  });

  // if (isDevelopment) {
    require('devtron').install();

    window.webContents.on('did-finish-load', () => {
      const {
        default: installExtension,
        REACT_DEVELOPER_TOOLS,
        REDUX_DEVTOOLS,
        REACT_PERF,
        APOLLO_DEVELOPER_TOOLS,
      } = require('electron-devtools-installer');

      [
        REACT_DEVELOPER_TOOLS,
        REDUX_DEVTOOLS,
        REACT_PERF,
        APOLLO_DEVELOPER_TOOLS,
      ].forEach((extension) => {
        installExtension(extension)
          // .then((name: string) => log.info('Added Extension: ', name))
          .catch((err: Error) => log.error('An error occurred: ', err));
      });
    });
  // }

  return window;
};


export const allowQuit = (allowed: boolean = false) => {
  quit = allowed;
};
