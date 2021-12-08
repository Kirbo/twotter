import { Tray, nativeImage, systemPreferences, Menu } from 'electron';
import path from 'path';

import packageJson from '../../../../package.json';

let tray: any | null = null;

export const createTray = async (
  mainWindow: any,
  handleOpen: () => void,
  handleQuit: () => void
) => {
  const getIcon = () =>
    path.join(
      __dirname,
      process.env.NODE_ENV === 'development' ? '../../../assets' : '',
      'icons',
      'fill',
      'icon_16x16.png'
    );

  if (process.platform === 'darwin') {
    systemPreferences.subscribeNotification(
      'AppleInterfaceThemeChangedNotification',
      () => {
        tray.setImage(getIcon());
      }
    );
  }

  tray = new Tray(nativeImage.createFromPath(getIcon()));

  const contextMenu = Menu.buildFromTemplate([
    {
      label: `Open ${packageJson.productName}`,
      click: () => handleOpen(),
    },
    {
      label: 'Quit',
      click: () => handleQuit(),
    },
  ]);

  const trayToggle = () => {
    if (mainWindow) {
      mainWindow.isVisible() ? mainWindow.hide() : mainWindow.show();
    } else {
      handleOpen();
    }
  };

  tray.setToolTip(packageJson.productName);
  tray.setContextMenu(contextMenu);
  tray.on('click', trayToggle);
};
