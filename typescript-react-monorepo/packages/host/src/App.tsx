import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import Routers from './Routers';

const App = () => {
  return <RouterProvider router={createBrowserRouter(Routers())} />;
};

export default App;
