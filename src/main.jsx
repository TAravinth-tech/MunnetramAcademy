import {createRoot,hydrateRoot} from 'react-dom/client';
import {BrowserRouter} from 'react-router-dom';
import App from './App.jsx';
import './styles.css';
const el=document.getElementById('root');
const app=<BrowserRouter><App/></BrowserRouter>;
el.children.length?hydrateRoot(el,app):createRoot(el).render(app);
