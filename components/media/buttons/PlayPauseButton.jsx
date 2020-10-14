import React from 'react';

import PropTypes from '../../../lib/PropTypes';
import BaseSvgButton from './BaseButton';
import playIcon from '../../../public/static/svgImages/common/play-no-border.svg';

const PlayPauseButton = ({ action }) => (
  <BaseSvgButton
    buttonClassName="library__item-play"
    svgClassName="library__item-icon"
    svgIcon={playIcon}
    action={action}
  />
);

PlayPauseButton.propTypes = {
  action: PropTypes.func.isRequired,
};

export default PlayPauseButton;
