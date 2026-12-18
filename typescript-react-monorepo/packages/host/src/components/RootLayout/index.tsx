import Layout from 'app1/Layout';

const RootLayout = () => {
  return (
    <Layout
      mainSideMenu={[
        { label: 'host', value: '/' },
        { label: 'app-1', value: '/app-1' },
        { label: 'app-2', value: '/app-2' },
      ]}
    />
  );
};

export default RootLayout;
