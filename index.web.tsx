import './src/global.css';

import App from './App';
import { AppRegistry } from 'react-native';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);

const rootTag = document.getElementById('root');

if (!rootTag) {
  throw new Error('Root element not found');
}

AppRegistry.runApplication(appName, {
  rootTag,
});
