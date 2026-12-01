import { initRouter } from './router/index.js';

const appElement = document.getElementById('app');

if (appElement) {
  initRouter(appElement);
}