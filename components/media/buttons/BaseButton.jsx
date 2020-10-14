import React from 'react';
import SVGInline from 'react-svg-inline';

import PropTypes from '../../../lib/PropTypes';

const BaseSvgButton = ({ action, buttonClassName, svgClassName, svgIcon, disabled }) => (
  <button className={buttonClassName} onClick={action} disabled={disabled}>
    <SVGInline
      className={svgClassName}
      svg={svgIcon}
    />
  </button>
);

BaseSvgButton.propTypes = {
  action: PropTypes.func.isRequired,
  buttonClassName: PropTypes.string,
  svgClassName: PropTypes.string,
  svgIcon: PropTypes.string.isRequired,
  disabled: PropTypes.bool,
};

export default BaseSvgButton;
