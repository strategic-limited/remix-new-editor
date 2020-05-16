import React from 'react';

import Tabs from '../common/stickers/Tabs';
import Content from '../common/stickers/Content';
import CloseButton from '../common/CloseButton';

import useUIStore from '../hooks/useUIStore';

const Stickers = () => {
  const { toggleRightBlock } = useUIStore();

  return (
    <div className="stickers">
      <p className="stickers-title">Add stickers</p>
      <Tabs />
      <Content />

      <CloseButton onClick={() => toggleRightBlock(false)} />
    </div>
  );
};

export default Stickers;
