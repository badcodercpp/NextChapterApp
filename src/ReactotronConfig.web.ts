import type { StoreEnhancer } from 'redux';

const noopEnhancer: StoreEnhancer = next => (reducer, preloadedState) =>
  next(reducer, preloadedState);

const reactotron = {
  createEnhancer: () => noopEnhancer,
};

export default reactotron;
