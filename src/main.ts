import './index.css';
import { mountApp } from './app/mount';

const root = document.getElementById('app');
if (root) {
  mountApp(root);
}
