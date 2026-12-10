import {renderToString} from 'react-dom/server';
import {StaticRouter} from 'react-router-dom/server';
import App from './App.jsx';
export {routes,meta,headHtml} from './seo.js';
export {SITE} from './data.js';
export const render=url=>renderToString(<StaticRouter location={url}><App/></StaticRouter>);
