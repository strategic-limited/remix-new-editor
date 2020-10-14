import React from 'react';

import PropTypes from '../../../lib/PropTypes';
import BaseSvgButton from './BaseButton';
import trashIcon from '../../../public/static/svgImages/trash.svg';

const RemoveButton = ({ action }) => (
  <BaseSvgButton
    buttonClassName="library__item-delete"
    svgClassName="library__item-icon"
    svgIcon={trashIcon}
    action={action}
  />
);

RemoveButton.propTypes = {
  action: PropTypes.func.isRequired,
};

export default RemoveButton;
