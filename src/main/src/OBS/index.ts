import { exec } from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';

const platform = os.platform();

const windowsPaths = [
  path.join('C:', 'Program Files', 'obs-studio', 'bin', '64bit', 'obs64.exe'),
  path.join(
    'C:',
    'Program Files (x86)',
    'obs-studio',
    'bin',
    '64bit',
    'obs64.exe'
  ),
];

const macOsPaths = [
  path.join('/', 'Applications', 'OBS.app'),
  path.join('~/', 'Applications', 'OBS.app'),
];

export const findOBS = () => {
  let found: any = null;

  if (platform === 'win32') {
    windowsPaths.forEach((executable) => {
      if (fs.existsSync(executable)) {
        found = executable;
      }
    });
  } else if (platform === 'darwin') {
    macOsPaths.forEach((executable) => {
      if (fs.existsSync(executable)) {
        found = executable;
      }
    });
  }

  return found;
};

export const openOBS = () => {
  const found = findOBS();
  const command =
    platform === 'darwin'
      ? `open ${found}`
      : `cd ${found.replace('obs64.exe', '')} & start "" obs64.exe`;
  const parameters: any = [];

  exec(command, parameters, (err: any, data: any) => {
    if (err) {
      console.error(err);
      return;
    }
  });
};
