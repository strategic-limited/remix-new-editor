import React from 'react';

import useUIStore from '../hooks/useUIStore';

import Tabs from '../common/stickers/Tabs';
import Content from '../common/stickers/Content';

const Stickers = () => {
  const { secondaryWindowType: activeTab } = useUIStore();

  return (
    <div className="stickers">
      <p className="stickers-title">Add stickers</p>
      <Tabs />
      <Content />
    </div>
  );
};

export default Stickers;
