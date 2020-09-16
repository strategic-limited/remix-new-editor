import React from 'react';

const TimelineSelector = (props) => {
  const { selection, left, top, width, height } = props;

  return (
    <div
      style={{
        top,
        left,
        width,
        height,
      }}
      className={selection ? 'timeline-selection' : ''}
    />
  )
};

export default TimelineSelector;
