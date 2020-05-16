import React from 'react';

import useUIStore from '../hooks/useUIStore';

import Content from '../common/lower-thirds/Content';
import CloseButton from '../common/CloseButton';

const LowerThirds = () => {
  const { toggleRightBlock } = useUIStore();

  return (
    <div className="lower-thirds">
      <div className="lower-thirds__body">
        <Content />
      </div>

      <CloseButton onClick={() => toggleRightBlock(false)} />
    </div>
  );
};

export default LowerThirds;
