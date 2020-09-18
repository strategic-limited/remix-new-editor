import React from 'react';
import PropTypes from '../../../lib/PropTypes';

const TimelineSelector = (props) => {
  const { selection, left, top, width, height, topRevert, leftRevert } = props;

  const timelineParent = document.querySelector('.timeline-side');

  return (
    <>
      {selection && (
        <div
          style={{
            top: !topRevert ? top : undefined,
            left: !leftRevert ? left : undefined,
            right: leftRevert
              ? ((
                timelineParent.offsetWidth + timelineParent.getBoundingClientRect().right
              ) / 2) + timelineParent.getBoundingClientRect().x - left
              : undefined,
            bottom: topRevert ? timelineParent.offsetHeight - top : undefined,
            width,
            height,
          }}
          className={selection ? 'timeline-selection' : ''}
        />
      )}
    </>
  );
};

TimelineSelector.propTypes = {
  selection: PropTypes.bool.isRequired,
  left: PropTypes.number.isRequired,
  top: PropTypes.number.isRequired,
  width: PropTypes.number.isRequired,
  height: PropTypes.number.isRequired,
  topRevert: PropTypes.bool.isRequired,
  leftRevert: PropTypes.bool.isRequired,
};

export default TimelineSelector;
