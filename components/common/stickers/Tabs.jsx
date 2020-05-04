import React from 'react';
import classnames from 'classnames';

import useUIStore from '../../hooks/useUIStore';

import { STICKERS_TABS } from '../../../lib/constants/stickers';

const Tabs = () => {
  const { secondaryWindowType: activeTab, openStickers } = useUIStore();

  return (
    <div className="stickers-tabs">
      {Object.keys(STICKERS_TABS).map(item => (
        <button
          className={classnames('stickers-tab', { 'stickers-tab-active': STICKERS_TABS[item] === activeTab })}
          onClick={() => openStickers(STICKERS_TABS[item])}
          key={STICKERS_TABS[item]}
        >
          {STICKERS_TABS[item]}
        </button>
      ))}
    </div>
  );
};

export default Tabs;
