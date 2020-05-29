import React from 'react';
import interact from 'interactjs';
import moment from 'moment';

import PropTypes from '../../lib/PropTypes';

import { TIME_DISPLAY_FORMAT } from '../../lib/constants/formats';

const DEFAULT_TIME_VALUE = '0:00:00';

const LineDuration = ({ duration }) => {
  const slider = interact('.line-duration-slider');

  const dragMoveListener = event => {
    const { target } = event;
    const x = (parseFloat(target.getAttribute('data-x')) || 0) + event.dx;
    // eslint-disable-next-line no-multi-assign
    target.style.webkitTransform = target.style.transform = `translate(${x}px)`;
    target.setAttribute('data-x', x);
  };

  const resizeListener = event => {
    const { target } = event;
    let x = (parseFloat(target.getAttribute('data-x')) || 0);
    target.style.width = `${event.rect.width}px`;
    x += event.deltaRect.left;
    // eslint-disable-next-line no-multi-assign
    target.style.webkitTransform = target.style.transform = `translate(${x}px)`;
    target.setAttribute('data-x', x);
  };

  slider
    .on('resizeend', () => console.log('resizeend'))
    .on('dragend', () => console.log('dragend'))
    .resizable({
      edges: {
        left: true,
        right: true,
        bottom: false,
        top: false,
      },

      listeners: {
        move: resizeListener,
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
      },
      inertia: true,
      modifiers: [
        interact.modifiers.restrictRect({
          restriction: 'parent',
          endOnly: true,
        }),
      ],
    });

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
        <div className="line-duration-slider">
          <div className="line-duration__toggle line-duration__toggle--left" />
          <div className="line-duration__toggle line-duration__toggle--right" />
        </div>
      </div>
    </div>
  );
};

LineDuration.propTypes = {
  duration: PropTypes.string,
};

export default LineDuration;
