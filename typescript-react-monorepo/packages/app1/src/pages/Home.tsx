import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      <h1>App 1 home</h1>
      <Link to="page-2">Page 2</Link>
    </div>
  );
};

export default Home;
