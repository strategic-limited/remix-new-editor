import React, { useEffect, useState } from 'react';
import { observer } from 'mobx-react';
import classnames from 'classnames';
import SVGInline from 'react-svg-inline';

import useUIStore from '../hooks/useUIStore';

import expandIcon from '../../public/static/svgImages/header/expand.svg';

const ExpandButton = observer(() => {
  const [isActive, setIsActive] = useState(true);

  const {
    radioButtonTop,
    radioButtonBottom,
    checkboxLeft,
    checkboxRight,
    closeAllWindows,
  } = useUIStore();

  useEffect(() => {
    if (!radioButtonTop && !radioButtonBottom && !checkboxLeft && !checkboxRight) {
      setIsActive(true);
    } else {
      setIsActive(false);
    }
  }, [radioButtonTop, radioButtonBottom, checkboxLeft, checkboxRight]);

  return (
    <button
      className={classnames('expandButton', { 'expandButton-active': isActive })}
      onClick={closeAllWindows}
    >
      <SVGInline
        className="expandButton-icon"
        svg={expandIcon}
        cleanup={['expand']}
      />
      <p>Expand</p>
    </button>
  );
});

export default ExpandButton;
