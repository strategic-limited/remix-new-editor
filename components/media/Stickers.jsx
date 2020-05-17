import React from 'react';
import classnames from 'classnames';

import Tabs from '../common/stickers/Tabs';
import Content from '../common/stickers/Content';
import CloseButton from '../common/CloseButton';

import useUIStore from '../hooks/useUIStore';

const Stickers = () => {
  const { toggleRightBlock, isTimelineOpen } = useUIStore();

  return (
    <div className={classnames('stickers', { 'big-window': !isTimelineOpen })}>
      <p className="stickers-title">Add stickers</p>
      <Tabs />
      <Content />

      <CloseButton onClick={() => toggleRightBlock(false)} />
    </div>
  );
};

export default Stickers;
