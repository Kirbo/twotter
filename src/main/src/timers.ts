import { TwotterStore, Intervals } from 'twotter';

// import constants from '../constants';
// import { request as requestScenes } from '../../redux/scenes';

const timers: Intervals = {
  // scenes: {
  //   event: null,
  //   time: constants.intervals.scenes.default,
  // },
};

// const startInterval = (name: string, callback: () => void, callNow: boolean = true) => {
//   if (callNow) {
//     callback();
//   }

//   timers[name].event = setInterval(() => {
//     callback();
//   }, timers[name].time);
// };

export const startTimers = async (
  store: TwotterStore,
  callNow: boolean = true
) => {
  await stopTimers();
  // startInterval('scenes', () => store.dispatch(requestScenes()), callNow);
};

export const stopTimers = async () => {
  return Object.keys(timers).forEach(async (name) => {
    clearInterval(timers[name].event);
  });
};
