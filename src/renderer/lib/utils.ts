import moment from 'moment';

const { shell } = window.require('electron');

export const openExternal = (url: string) => {
  shell.openExternal(url);
};

export const lengthFormat = (duration: number) => (
  duration >= 3600000
    ? moment(duration).format('hh:mm:ss')
    : moment(duration).format('mm:ss')
);
