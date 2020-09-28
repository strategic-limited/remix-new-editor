import React, { useState } from 'react';
import { observer } from 'mobx-react';
import classnames from 'classnames';
import SVGInline from 'react-svg-inline';

import useUIStore from '../hooks/useUIStore';
import useProjectStore from '../hooks/useProjectStore';

import expandIcon from '../../public/static/svgImages/header/expand.svg';
import HelpIconComponent from './HelpIcon';
import { headerTooltips } from '../../lib/constants/tooltips';

const ExpandButton = observer(() => {
  let expandTooltipTime;

  const [expandTooltip, setExpandTooltip] = useState(false);

  const {
    closeAllWindows,
    isExpand,
  } = useUIStore();

  const { releaseElement } = useProjectStore();

  const onCLick = () => {
    closeAllWindows();
    releaseElement();
  };

  const handleOpenExpandTooltip = () => {
    expandTooltipTime = setTimeout(() => setExpandTooltip(true), 1000);
  };

  const handleCloseExpandTooltip = () => {
    clearTimeout(expandTooltipTime);
    setExpandTooltip(false);
  };

  return (
    <button
      className={classnames('expandButton', { 'expandButton-active': isExpand })}
      onClick={onCLick}
      onMouseEnter={() => handleOpenExpandTooltip()}
      onMouseLeave={() => handleCloseExpandTooltip()}
    >
      <div className="expandButton-content">
        <SVGInline
          className="expandButton-icon"
          svg={expandIcon}
          cleanup={['expand']}
        />
        <p>Expand</p>
      </div>
      <HelpIconComponent
        noIcon
        message={headerTooltips.expand}
        onParentMouseEntered={expandTooltip}
      />
    </button>
  );
});

export default ExpandButton;
