import * as React from 'react';
import { Link, Outlet } from 'react-router-dom';

export type LayoutProps = {
  mainSideMenu?: { label: string; value: string }[];
};

const Layout: React.FC<LayoutProps> = ({ mainSideMenu = [] }) => {
  return (
    <div>
      <ul>
        {mainSideMenu.map(({ label, value }) => (
          <li key={value}>
            <Link to={value}>{label}</Link>
          </li>
        ))}
      </ul>
      <div>
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
