import dynamic from 'next/dynamic';
import React from 'react';
import ReactDOM from 'react-dom';
import Button from '../components/Button';

const RemoteButton = dynamic(
  async () => {
    const { createInstance } = await import('@module-federation/runtime');
    const host = createInstance({
      name: 'host',
      remotes: [{ name: 'remote', entry: 'http://localhost:3001/remote.js' }],
      shared: {
        react: {
          version: React.version,
          lib: () => React,
          shareConfig: { singleton: true, requiredVersion: false },
        },
        'react-dom': {
          version: ReactDOM.version,
          lib: () => ReactDOM,
          shareConfig: { singleton: true, requiredVersion: false },
        },
      },
    });
    const button = await host.loadRemote('remote/Button');
    return button.default;
  },
  { ssr: false },
);

export default function Home() {
  return (
    <div style={{ padding: '2%' }}>
      <h1>Next JS and React</h1>
      <h2>Host - Button</h2>
      <Button />
      <h2>Client - Button</h2>
      <RemoteButton />
    </div>
  );
}
