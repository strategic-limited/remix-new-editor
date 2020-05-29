import React, { useEffect, useRef, useState } from 'react';
import interact from 'interactjs';
import moment from 'moment';

import PropTypes from '../../lib/PropTypes';

import { TIME_DISPLAY_FORMAT } from '../../lib/constants/formats';

const DEFAULT_TIME_VALUE = '0:00:00';

const LineDuration = ({ duration, from, to }) => {
  const refSlider = useRef();
  const [slider, setSlider] = useState();

  useEffect(() => {
    setSlider(interact(refSlider.current));
  }, []);

  const dragMoveListener = event => {
    const { target } = event;
    const parentWidth = refSlider.current.parentNode.offsetWidth;
    const currentLeft = target.style.left.replace(/%/g, '');

    const x = (((parentWidth * currentLeft) / 100) || 0) + event.dx;
    const relativeLeft = (x / parentWidth) * 100;

    target.style.left = `${relativeLeft}%`;
  };

  const resizeListener = event => {
    const parentWidth = refSlider.current.parentNode.offsetWidth;
    const { target } = event;
    const currentLeft = target.style.left.replace(/%/g, '');

    let x = ((parentWidth * currentLeft) / 100) || 0;
    target.style.width = `${(event.rect.width / parentWidth) * 100}%`;
    x += event.deltaRect.left;

    const relativeLeft = (x / parentWidth) * 100;

    target.style.left = `${relativeLeft}%`;
  };

  if (slider) {
    slider
      .resizable({
        edges: {
          left: true,
          right: true,
          bottom: false,
          top: false,
        },

        listeners: {
          move: resizeListener,
          end: () => console.log('resizeend'),
        },
        modifiers: [
          interact.modifiers.restrictEdges({
            outer: 'parent',
          }),
          interact.modifiers.restrictSize({
            min: {
              width: 1,
              height: 35,
            },
          }),
        ],
        inertia: true,
      })
      .draggable({
        listeners: {
          move: dragMoveListener,
          end: () => console.log('dragend'),
        },
        inertia: true,
        modifiers: [
          interact.modifiers.restrictRect({
            restriction: 'parent',
            endOnly: true,
          }),
        ],
      });
  }

  const formattedValue = seconds => {
    if (!seconds) {
      return DEFAULT_TIME_VALUE;
    }

    const time = moment.duration({ seconds });
    return moment({ minutes: 0, seconds: 0 }).add(time).format(TIME_DISPLAY_FORMAT);
  };

  return (
    <div>
      <div className="line-duration-block">
        <p className="line-duration-time">0:00</p>
        <p className="line-duration-time">{formattedValue(duration)}</p>
      </div>
      <div className="line-duration">
        <div className="line-duration-slider" ref={refSlider}>
          <div className="line-duration__toggle line-duration__toggle--left" />
          <div className="line-duration__toggle line-duration__toggle--right" />
        </div>
      </div>
    </div>
  );
};

LineDuration.propTypes = {
  duration: PropTypes.string,
  from: PropTypes.number,
  to: PropTypes.number,
};

export default LineDuration;
