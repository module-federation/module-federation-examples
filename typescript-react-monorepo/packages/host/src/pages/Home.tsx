import RemoteButton from 'app2/Button';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      <h1>Host home</h1>
      <RemoteButton label="Button from app2" />
      <br />
      <br />
      <Link to="page-2">Page 2</Link>
    </div>
  );
};

export default Home;
