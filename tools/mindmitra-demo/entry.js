// Opens MindMitra's screens directly, without the Expo template's own menu bar.
import './alert';
import { registerRootComponent } from 'expo';
import App from '../src/app/index';

registerRootComponent(App);
