import React from 'react';
import classnames from 'classnames';

import useUIStore from '../hooks/useUIStore';

import Content from '../common/lower-thirds/Content';
import CloseButton from '../common/CloseButton';

const LowerThirds = () => {
  const { toggleRightBlock, isTimelineOpen } = useUIStore();

  return (
    <div className={classnames('lower-thirds', { 'big-window': !isTimelineOpen })}>
      <div className="lower-thirds__body">
        <Content />
      </div>

      <CloseButton onClick={() => toggleRightBlock(false)} />
    </div>
  );
};

export default LowerThirds;
