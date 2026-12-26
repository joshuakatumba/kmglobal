import { renderToString } from 'react-dom/server';
import { App } from './App';

export { PAGES } from './content';
export const render = (path) => renderToString(<App initial={{ path, hash: '' }} />);
