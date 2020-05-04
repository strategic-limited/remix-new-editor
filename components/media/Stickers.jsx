import React from 'react';

import { STICKERS_TABS } from '../../lib/constants/stickers';

import useUIStore from '../hooks/useUIStore';

import Tabs from '../common/stickers/Tabs';

const Stickers = () => {
  const { secondaryWindowType: tab } = useUIStore();

  return (
    <div className="stickers">
      <p className="stickers-title">Add stickers</p>
      <Tabs onClick={() => console.log("click")} />
    </div>
  );
};

export default Stickers;
