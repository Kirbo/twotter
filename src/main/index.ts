import { app, BrowserWindow } from 'electron'
import installExtension, {
  REACT_DEVELOPER_TOOLS,
  REDUX_DEVTOOLS,
} from 'electron-devtools-installer'
import fs from 'fs'
import 'source-map-support/register'
import rootSaga from '../redux/rootSaga'
import store from '../redux/storeMain'
import { allowQuit, createMainWindow } from './src/BrowserWindow'
import log from './src/Logger'
import MenuBuilder from './src/MenuBuilder'
import { handleOpenUrl } from './src/OpenUrl'
import { watchPowerStates } from './src/PowerMonitor'
import { createTray } from './src/Tray'

let mainWindow: BrowserWindow
let quit = false

const isDevelopment =
  process.env.NODE_ENV !== 'production' || process.env.DEBUG_PROD === 'true'

const showDock = () => {
  if (app.dock) {
    app.dock.show()
  }
}

const createWindow = async () => {
  mainWindow = createMainWindow()
  if (isDevelopment) {
    mainWindow.webContents.openDevTools()
  }
}

const handleOpen = () => {
  if (mainWindow) {
    if (mainWindow.isMinimized()) {
      mainWindow.restore()
    }
    mainWindow.show()
    mainWindow.focus()
  } else {
    createWindow()
  }
}

const handleQuit = () => {
  quit = true
  allowQuit(true)
  app.quit()
}

const handleCreateWindow = async () => {
  await createTray(mainWindow, handleOpen, handleQuit)
  showDock()
  await createWindow()
  const menuBuilder = new MenuBuilder(mainWindow)
  menuBuilder.buildMenu()
}

const showOrCreateWindow = () => {
  if (mainWindow) {
    if (mainWindow.isMinimized()) {
      mainWindow.restore()
    }
    mainWindow.focus()
    showDock()
  } else {
    createWindow()
  }
}

const onOpenUrl = (uri: string) => {
  handleOpenUrl(uri)
    .then(response => {
      if (response) {
        showOrCreateWindow()
      }
    })
    .catch(error => {
      log.error(error)
    })
}

const gotTheLock = app.requestSingleInstanceLock()

const extensionsFilePath = `${app.getPath('userData')}/DevTools Extensions`

// if (isDevelopment) {

if (fs.existsSync(extensionsFilePath)) {
  fs.unlinkSync(extensionsFilePath)
}

app.whenReady().then(() => {
  require('devtron').install()
  ;[REACT_DEVELOPER_TOOLS, REDUX_DEVTOOLS].forEach(extension => {
    installExtension(extension)
      .then(name => log.info(`Added Extension:  ${name}`))
      .catch(err => log.error('An error occurred: ', err))
  })
})
// }

if (!gotTheLock) {
  app.quit()
} else {
  app
    .on('activate', () => {
      showDock()
      if (mainWindow === null) {
        handleCreateWindow()
      } else {
        mainWindow.show()
      }
    })
    .on('ready', () => {
      store.runSaga(rootSaga)
      watchPowerStates()
      handleCreateWindow()
    })
    .on('second-instance', async (event, argv, cwd) => {
      event.preventDefault()
      onOpenUrl(argv.slice(-1)[0])
    })
    .on('open-url', async (event, uri) => {
      event.preventDefault()
      onOpenUrl(uri)
    })
    .on('open-file', (event, uri) => {
      event.preventDefault()
      log.info('open-file uri', uri)
    })
    .on('will-quit', event => {
      if (!quit) {
        event.preventDefault()

        if (mainWindow) {
          mainWindow.hide()
        }
      }
    })
}
