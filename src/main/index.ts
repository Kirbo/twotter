import { app, BrowserWindow, ipcMain } from 'electron';
import 'source-map-support/register';
import * as ioSetup from 'socket.io';
import express from 'express';
import { Server } from 'http';
import path from 'path';

import log from './src/Logger';

import { createMainWindow, allowQuit } from './src/BrowserWindow';
import MenuBuilder from './src/MenuBuilder';
import { createTray } from './src/Tray';
import { watchPowerStates } from './src/PowerMonitor';
import { handleOpenUrl } from './src/OpenUrl';

import store from '../redux/storeMain';
import rootSaga from '../redux/rootSaga';
import { openOBS } from './src/OBS';

const expressApp = express();
const server = new Server(expressApp);

const io = ioSetup(server);

server.listen(80);

expressApp.get('/overlay', (req: any, res: any) => {
  res.send(`jep: ${path.resolve(__dirname, '../renderer', 'overlay.html')}`);
  // res.sendFile(path.resolve(__dirname, '../renderer', 'overlay.html'));
});

io.on('connection', (socket: any) => {
  socket.emit('news', { hello: 'world' });
  socket.on('my other event', (data: any) => {
    console.log(data);
  });
});

store.runSaga(rootSaga);

let mainWindow: BrowserWindow;
let quit = false;

const isDevelopment = process.env.NODE_ENV !== 'production' || process.env.DEBUG_PROD === 'true';

const showDock = () => {
  if (app.dock) {
    app.dock.show();
  }
};

const createWindow = async () => {
  mainWindow = createMainWindow();
  if (isDevelopment) {
    mainWindow.webContents.openDevTools();
  }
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
  watchPowerStates();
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
  handleOpenUrl(uri)
    .then(response => {
      if (response) {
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
      showDock();
      if (mainWindow === null) {
        handleCreateWindow();
      } else {
        mainWindow.show();
      }
    })
    .on('ready', () => {
      handleCreateWindow();
    })
    .on('second-instance', async (event, argv, cwd) => {
      event.preventDefault();
      onOpenUrl(argv.slice(-1)[0]);
    })
    .on('open-url', async (event, uri) => {
      event.preventDefault();
      onOpenUrl(uri);
    })
    .on('open-file', (event, uri) => {
      event.preventDefault();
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

ipcMain
  .on('renderer-reload', (event: any) => {
    delete require.cache[require.resolve('../redux/rootReducer')];
    store.replaceReducer(require('../redux/rootReducer'));

    delete require.cache[require.resolve('../redux/rootSaga')];
    store.runSaga(require('../redux/rootSaga'));

    event.returnValue = true;
  })
  .on('open-obs', (event: any) => {
    openOBS();
  });
