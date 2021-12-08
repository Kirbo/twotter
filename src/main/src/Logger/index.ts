import log from 'electron-log';

Object.assign(console, log.functions);

log.transports.file.getFile();

// log.transports.file.level = false;
// log.transports.console.level = false;

log.transports.console.format =
  '[{y}-{m}-{d} {h}:{i}:{s}.{ms}] [{level}] {text}';

export default log;
