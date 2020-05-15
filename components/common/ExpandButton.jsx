import React from 'react';
import SVGInline from 'react-svg-inline';

import expandIcon from '../../public/static/svgImages/header/expand.svg';

const ExpandButton = () => {
  return (
    <button className="expand">
      <SVGInline
        className="expand-icon"
        svg={expandIcon}
        cleanup={['expand']}
      />
      <p>Expand</p>
    </button>
  );
};

export default ExpandButton;
