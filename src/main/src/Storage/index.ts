import storage from 'electron-json-storage';
import log from 'electron-log';

export default {
  get: async (key: string) => new Promise((resolve, reject) => {
    storage.get(key, (error: any, data: any) => {
      if (error) {
        log.error(`get ${key}`, error);
        reject(error);
      }
      resolve(data);
    });
  }),

  set: async (key: string, value: any) => new Promise((resolve, reject) => {
    storage.set(key, value, async (error: any) => {
      if (error) {
        log.error(`set ${key}`, error);
        reject(error);
      }
      resolve(value);
    });
  }),
};
