import moment from 'moment';

let shell: any;
if (window.require) {
  shell = window.require('electron').shell;
}

export const openExternal = (url: string) => {
  if (shell) {
    shell.openExternal(url);
  } else {
    window.open(url, '_blank');
  }
};

export const lengthFormat = (duration: number) => (
  duration >= 3600000
    ? moment(duration).format('hh:mm:ss')
    : moment(duration).format('mm:ss')
);
