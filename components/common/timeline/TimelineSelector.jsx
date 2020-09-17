import React from 'react';
import PropTypes from '../../../lib/PropTypes';

const TimelineSelector = (props) => {
  const { selection, left, top, width, height } = props;

  return (
    <>
      {selection && (
        <div
          style={{
            top,
            left,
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
};

export default TimelineSelector;
