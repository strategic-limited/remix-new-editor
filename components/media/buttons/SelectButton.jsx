import React from 'react';

import PropTypes from '../../../lib/PropTypes';
import BaseSvgButton from './BaseButton';
import addIcon from '../../../public/static/svgImages/add-white.svg';

const SelectButton = ({ action }) => (
  <BaseSvgButton
    buttonClassName="library__item-add"
    svgClassName="library__item-icon"
    svgIcon={addIcon}
    action={action}
  />
);

SelectButton.propTypes = {
  action: PropTypes.func.isRequired,
};

export default SelectButton;
