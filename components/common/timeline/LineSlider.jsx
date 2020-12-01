import React, { useMemo } from 'react';
import Timeline from 'timeline/lib/index';
import PropTypes from 'prop-types';

const LineSlider = ({ startDate, endDate, startDateWithZoom, endDateWithZoom }) => {
  const layouts = [
    {
      key: 1,
      row: 0,
      start: startDate,
      end: endDate,
      isResizable: false,
    },
  ];

  const line = useMemo(() => {
    const array = [];
    const maxI = (endDate.diff(startDate)) / 1000;
    for (let i = 0; i <= maxI; i++) {
      array.push(i);
    }
    return array.map((el, i) => {
      if (i % 2 === 0 && i !== maxI) {
        return (
          <div className="line-slider-item">
            <div className="line-slider-block" />
            <div className="line-slider-number">
              0.
              {i}
            </div>
          </div>
        );
      } else if (i === maxI) {
        return (
          <div className="line-slider-item">
            <div className="line-slider-block" />
          </div>
        );
      } else {
        return (
          <div className="line-slider-item">
            <div className="line-slider-little-block" />
          </div>
        );
      }
    });
  }, [startDate, endDate]);

  const components = React.useMemo(() => layouts.map(item => {
    item.render = (props) => (
      <span className="line-slider-element" {...props}>
        {line}
      </span>
    );
    return item;
  }), [line]);

  return (
    <Timeline
      shallowUpdateCheck
      items={components}
      groups={[{ id: 0 }]}
      startDate={startDateWithZoom}
      endDate={endDateWithZoom}
      originalStartDate={startDate}
      originalEndDate={endDate}
      onInteraction={() => {}}
      itemHeight={29}
      componentId="timeline-line"
      layersNumber={1}
    />
  );
};

LineSlider.propTypes = {
  startDate: PropTypes.shape({}).isRequired,
  endDate: PropTypes.shape({
    diff: PropTypes.func.isRequired,
  }).isRequired,
  startDateWithZoom: PropTypes.shape({}).isRequired,
  endDateWithZoom: PropTypes.shape({}).isRequired,
};

export default LineSlider;
