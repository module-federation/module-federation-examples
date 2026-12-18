import type { RouteObject } from 'react-router-dom';
import Home from '../pages/Home';
import Page_2 from '../pages/Page_2';
import RootLayout from '../components/RootLayout';

const Local = (): RouteObject => {
  return {
    path: '/',
    element: <RootLayout />,
    children: [
      { path: '', element: <Home /> },
      { path: 'page-2', element: <Page_2 /> },
    ],
  };
};

export default Local;
