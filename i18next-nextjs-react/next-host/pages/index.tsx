import type { NextPage } from 'next';
import dynamic from 'next/dynamic';
import React, { useEffect, useState, type ComponentType, type MouseEvent } from 'react';
import i18nService, * as service from 'i18next-shared-lib/lib/i18nService';
import * as translation from 'i18next-shared-lib/lib/useInstanceTranslation';
import sharedLib from 'i18next-shared-lib/package.json';
import useNextHostTranslation from '../i18n/useNextHostTranslation';

const ReactRemoteContent = dynamic(
  async () => {
    const { createInstance } = await import('@module-federation/runtime');
    const host = createInstance({
      name: 'nextHost',
      remotes: [{ name: 'reactRemote', entry: 'http://localhost:3002/remoteEntry.js' }],
      shared: {
        react: {
          version: React.version,
          lib: () => React,
          shareConfig: { singleton: true, requiredVersion: false },
        },
        'i18next-shared-lib/lib/i18nService': {
          version: sharedLib.version,
          lib: () => service,
          shareConfig: { singleton: true, requiredVersion: false },
        },
        'i18next-shared-lib/lib/useInstanceTranslation': {
          version: sharedLib.version,
          lib: () => translation,
          shareConfig: { singleton: true, requiredVersion: false },
        },
      },
    });
    const remote = await host.loadRemote<{ default: ComponentType }>('reactRemote/Content');
    if (!remote) throw new Error('Could not load reactRemote/Content');
    return remote.default;
  },
  { ssr: false },
);

const Home: NextPage = () => {
  const { t: translate, i18n } = useNextHostTranslation('next-main');
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);

  // Match the static HTML before using the language saved in the browser.
  const t = hydrated ? translate : i18n.getFixedT('en', 'next-main');

  const switchLanguage = () => {
    i18nService.switchLanguage();
  };

  const handleSectionClick = () => {
    switchLanguage();
  };

  const handleButtonClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    switchLanguage();
  };
  return (
    <main
      style={{
        border: 'dashed 5px red',
        padding: 20,
      }}
    >
      <header
        style={{
          marginBottom: 10,
        }}
      >
        <h1>Next Host</h1>
      </header>
      <section
        onClick={handleSectionClick}
        style={{
          marginBottom: 10,
          cursor: 'pointer',
        }}
      >
        <p>{t('mainText')}</p>
        <button onClick={handleButtonClick}>{t('changeLanguageButtonLabel')}</button>
        <div style={{ marginTop: 10 }}>
          <h2>{`${t('remoteChildTitle')} :`}</h2>
          <ReactRemoteContent />
        </div>
      </section>
    </main>
  );
};

export default Home;
