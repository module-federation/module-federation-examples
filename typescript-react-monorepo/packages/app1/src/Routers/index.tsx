import type { RouteObject } from 'react-router-dom';
import Home from '../pages/Home';
import Page_2 from '../pages/Page_2';

const Routers = (): RouteObject => {
  return {
    path: 'app-1',
    children: [
      { path: '', element: <Home /> },
      { path: 'page-2', element: <Page_2 /> },
    ],
  };
};

export default Routers;
