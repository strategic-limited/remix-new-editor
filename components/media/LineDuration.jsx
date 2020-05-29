import React from 'react';
import interact from 'interactjs';

const LineDuration = () => {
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

  return (
    <div className="line-duration">
      <div className="line-duration-slider">
        <div className="line-duration__toggle line-duration__toggle--left" />
        <div className="line-duration__toggle line-duration__toggle--right" />
      </div>
    </div>
  );
};

export default LineDuration;
