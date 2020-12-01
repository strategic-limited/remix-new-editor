// import React, { useMemo } from 'react';
// import classnames from 'classnames';
// import { observer } from 'mobx-react';
//
// import { SANTISECOND } from '../../../lib/constants/project';
//
// import useUIStore from '../../hooks/useUIStore';
//
// const LineSlider = observer(({ sliderWidth, maxValue, zoom, startDate }) => {
//   const { isTimelineOpen } = useUIStore();
//
//   const width = useMemo(() => sliderWidth * (1 + (1 - zoom)), [sliderWidth, zoom]);
//   const left = useMemo(() => {
//     const start = parseFloat((startDate / 1000), 10);
//     const duration = parseFloat((maxValue / SANTISECOND), 10);
//     return -((width / duration) * start);
//   }, [startDate, maxValue, width, zoom]);
//
//   const line = useMemo(() => {
//     const array = [];
//     const maxI = parseInt((maxValue / SANTISECOND), 10);
//     for (let i = 0; i <= maxI; i++) {
//       array.push(i);
//     }
//     return array.map((el, i) => {
//       if (i % 2 === 0 && i !== maxI) {
//         return (
//           <div className="line-slider-item">
//             <div className="line-slider-block" />
//             <div className="line-slider-number">
//               0.
//               {i}
//             </div>
//           </div>
//         );
//       } else if (i === maxI) {
//         return (
//           <div className="line-slider-item">
//             <div className="line-slider-block" />
//           </div>
//         );
//       } else {
//         return (
//           <div className="line-slider-item">
//             <div className="line-slider-little-block" />
//           </div>
//         );
//       }
//     });
//   }, [sliderWidth, maxValue]);
//
//   return (
//     <div style={{width: `${width}px`, left: `${left}px`}} className={classnames('line-slider', { 'line-slider-hidden': !isTimelineOpen })}>{line}</div>
//   );
// });
//
// export default LineSlider;

import React, { useState, useMemo } from 'react';
import Timeline from 'timeline/lib/index';
import classnames from 'classnames';

import useUIStore from '../../hooks/useUIStore';

const LineSlider = ({ startDate, endDate, startDateWithZoom, endDateWithZoom }) => {
  const { isTimelineOpen } = useUIStore();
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
    console.log(maxI);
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

  const components = React.useMemo(() => layouts.map((item, index, array) => {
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

export default LineSlider;
