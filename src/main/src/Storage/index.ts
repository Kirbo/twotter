import storage from 'electron-json-storage-sync';
import log from 'electron-log';

class Storage {
  async getAsync(key: string, fallback: any = undefined) {
    return new Promise((resolve, reject) => {
      const result = storage.get(key);
      if (result.status) {
        resolve(result.data);
      } else if (fallback) {
        resolve(fallback);
      } else if (result.error.code !== 'ENOENT') {
        log.error(`get ${key}`, result.error);
        reject(result.error);
      } else {
        resolve(undefined);
      }
    })
  }

  get(key: string, fallback: any = undefined) {
    const result = storage.get(key);
    if (result.status) {
      return result.data;
    } else if (fallback) {
      return fallback;
    } else if (result.error.code !== 'ENOENT') {
      log.error(`get ${key}`, result.error);
      return result.error;
    } else {
      return undefined;
    }
  }

  async setAsync(key: string, value: any) {
    return new Promise((resolve, reject) => {
      const result = storage.set(key, value);
      if (result.status) {
        resolve(result.data);
      } else {
        log.error(`get ${key}`, result.error);
        reject(result.error);
      }
    });
  }

  set(key: string, value: any) {
    const result = storage.set(key, value);
    if (result.status) {
      return result.data;
    } else {
      log.error(`get ${key}`, result.error);
      return result.error;
    }
  }
}

export default new Storage()
