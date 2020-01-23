import { app, BrowserWindow, ipcMain } from 'electron';
import 'source-map-support/register';

import { createMainWindow, allowQuit } from './src/BrowserWindow';
import MenuBuilder from './src/MenuBuilder';
import { createTray } from './src/Tray';
import { watchPowerStates } from './src/PowerMonitor';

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
};

const handleOpen = () => {
  if (mainWindow) {
    if (mainWindow.isMinimized()) {
      mainWindow.restore();
    }
    mainWindow.show();
    mainWindow.focus();
    showDock();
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

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app
    .on('second-instance', (event, commandLine) => {
      event.preventDefault();
      if (mainWindow) {
        if (mainWindow.isMinimized()) {
          mainWindow.restore();
        }
        mainWindow.focus();
        showDock();
      } else {
        handleCreateWindow();
      }
    });
}

app
  .on('activate', async () => {
    showDock();
    if (mainWindow === null) {
      handleCreateWindow();
    } else {
      mainWindow.show();
    }
  })
  .on('ready', async () => {
    handleCreateWindow();
  })
  .on('will-quit', (event) => {
    if (!quit) {
      event.preventDefault();

      if (mainWindow) {
        mainWindow.hide();
      }
      if (app.dock) {
        app.dock.hide();
      }
    }
  });

ipcMain.on('renderer-reload', (event: any) => {
  delete require.cache[require.resolve('../redux/rootReducer')];
  store.replaceReducer(require('../redux/rootReducer'));

  delete require.cache[require.resolve('../redux/rootSaga')];
  store.runSaga(require('../redux/rootSaga'));

  event.returnValue = true;
});
