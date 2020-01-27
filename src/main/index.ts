import { app, BrowserWindow, ipcMain } from 'electron';
import 'source-map-support/register';

import log from '../logger';

import { createMainWindow, allowQuit } from './src/BrowserWindow';
import MenuBuilder from './src/MenuBuilder';
import { createTray } from './src/Tray';
import { watchPowerStates } from './src/PowerMonitor';
import { handleOpenUrl } from './src/OpenUrl';

import store from '../redux/storeMain';
import rootSaga from '../redux/rootSaga';

store.runSaga(rootSaga);

let mainWindow: BrowserWindow;
let quit = false;

const showDock = () => {
  if (app.dock) {
    app.dock.show();
  }
};

const createWindow = async () => {
  mainWindow = await createMainWindow(app);
  // if (isDevelopment) {
  mainWindow.webContents.openDevTools();
  // }
};

const handleOpen = () => {
  if (mainWindow) {
    if (mainWindow.isMinimized()) {
      mainWindow.restore();
    }
    mainWindow.show();
    mainWindow.focus();
  } else {
    createWindow();
  }
};

const handleQuit = () => {
  quit = true;
  allowQuit(true);
  app.quit();
};

const handleCreateWindow = async () => {
  watchPowerStates(store);
  await createTray(mainWindow, handleOpen, handleQuit);
  showDock();
  await createWindow();
  const menuBuilder = new MenuBuilder(mainWindow);
  menuBuilder.buildMenu();
};

const showOrCreateWindow = () => {
  if (mainWindow) {
    if (mainWindow.isMinimized()) {
      mainWindow.restore();
    }
    mainWindow.focus();
    showDock();
  } else {
    createWindow();
  }
}

const onOpenUrl = (uri: string) => {
  log.info('got uri', uri);
  handleOpenUrl(uri)
    .then(response => {
      if (response) {
        log.log('uri response', response);
        showOrCreateWindow();
      }
    })
    .catch(error => {
      log.error(error)
    });
}

const gotTheLock = app.requestSingleInstanceLock();

if (!gotTheLock) {
  app.quit()
} else {
  app
    .on('activate', () => {
      log.info('active');
      showDock();
      if (mainWindow === null) {
        handleCreateWindow();
      } else {
        mainWindow.show();
      }
    })
    .on('ready', () => {
      log.info('ready');
      handleCreateWindow();
    })
    .on('second-instance', async (event, argv, cwd) => {
      event.preventDefault();
      log.info('second-instance: event', event);
      log.info('second-instance: argv', argv);
      log.info('second-instance: cwd', cwd);
      onOpenUrl(argv.slice(-1)[0]);
    })
    .on('open-url', async (event, uri) => {
      event.preventDefault();
      log.info('open-url event', event);
      log.info('open-url uri', uri);
      onOpenUrl(uri);
    })
    .on('open-file', (event, uri) => {
      event.preventDefault();
      log.info('open-file event', event);
      log.info('open-file uri', uri);
    })
    .on('will-quit', (event) => {
      if (!quit) {
        event.preventDefault();

        if (mainWindow) {
          mainWindow.hide();
        }
      }
    });
}

ipcMain.on('renderer-reload', (event: any) => {
  delete require.cache[require.resolve('../redux/rootReducer')];
  store.replaceReducer(require('../redux/rootReducer'));

  delete require.cache[require.resolve('../redux/rootSaga')];
  store.runSaga(require('../redux/rootSaga'));

  event.returnValue = true;
});
