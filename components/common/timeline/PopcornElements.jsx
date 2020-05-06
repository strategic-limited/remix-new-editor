import React from 'react';
import { observer } from 'mobx-react';

import PopcornElement from './PopcornElement';
import ResponsiveGrid from '../../form/grids/ResponsiveGrid';

import PropTypes from '../../../lib/PropTypes';

import useProjectStore from '../../hooks/useProjectStore';

import { SANTISECOND } from '../../../lib/constants/project';
import { MIN_DURATION, POPCORN_ELEMENT_TYPES, SEQUENCER } from '../../../lib/constants/popcorn';
import { NONE_CLASS } from '../../../lib/constants/animations';
import { DEFAULT_SETTINGS } from '../../../lib/constants/settings';
import {
  TRANSITION_APPEARING_INTERVAL,
  TRANSITION_DEFAULT_DURATION,
  TRANSITION_TIMELINE_OFFSET,
} from '../../../lib/constants/settings/video-transition';


const PopcornElements = observer(({ width }) => {
  const projectStore = useProjectStore();

  const {
    duration: cols,
    setLayer,
    updateStartEnd,
    elements,
    layers,
    addElement,
  } = projectStore;

  const layersCount = React.useMemo(() => layers.length, [layers.length]);

  if (!layersCount) {
    return null;
  }

  const getExtraDuration = React.useCallback((animation) => {
    if (animation && animation.out && animation.out.duration && animation.out.type !== NONE_CLASS) {
      return animation.out.duration;
    }
    return 0;
  }, []);

  const getEnd = React.useCallback((end, animation) => {
    end += getExtraDuration(animation);
    return end;
  }, [getExtraDuration]);

  const insertTransition = async (transitionOptions, nextElementOptions) => {
    await updateStartEnd(nextElementOptions.id, nextElementOptions.start, nextElementOptions.end);
    await addElement({
      ...DEFAULT_SETTINGS[POPCORN_ELEMENT_TYPES.VIDEO_TRANSITION],
      ...transitionOptions,
    });
  };

  const backgroundGrid = React.useMemo(() => {
    const arr = [];
    for (let i = 0; i < layersCount; i++) {
      arr.push(i);
    }
    return arr.map((value) => <div className="element-row" key={`background-${value}`} />);
  }, [layersCount]);

  const layouts = React.useMemo(() => {
    const result = [];
    elements.forEach(element => {
      const { popcornOptions: { id: i, start, end, animation, title }, type } = element;
      const layer = layers.find(item => item.id === element.track);
      const x = start * SANTISECOND;
      const w = (getEnd(end, animation) - start) * SANTISECOND;
      result.push({
        i,
        x,
        w,
        h: 1,
        type,
        minH: 1,
        maxH: 1,
        animation,
        title,
        y: layer.order,
        maxW: cols - x,
        minW: (MIN_DURATION + getExtraDuration(animation)) * SANTISECOND,
      });
    });
    return result;
  }, [cols, elements, getEnd, getExtraDuration, layers]);

  const components = React.useMemo(() => layouts.map((item, index, items) => {
    let transitionOptions = null;
    let followingElementOptions = null;
    let withTransition = false;
    const nextEl = items[index + 1];
    const prevEl = items[index - 1];

    if (
      item.type === SEQUENCER
      && nextEl
      && nextEl.type === SEQUENCER
      && item.y === nextEl.y
      && item.x < nextEl.x
      && (nextEl.x - (item.x + item.w)) / SANTISECOND < TRANSITION_APPEARING_INTERVAL
    ) {
      withTransition = true;
      const transitionWithOffset = TRANSITION_TIMELINE_OFFSET + TRANSITION_DEFAULT_DURATION;
      transitionOptions = {
        from: item.i,
        to: nextEl.i,
        start: (item.x + item.w) / SANTISECOND + TRANSITION_TIMELINE_OFFSET,
        end: nextEl.x / SANTISECOND + transitionWithOffset,
      };
      followingElementOptions = {
        id: nextEl.i,
        start: (nextEl.x / SANTISECOND) + transitionWithOffset,
        end: (nextEl.x + nextEl.w) / SANTISECOND + transitionWithOffset,
      };
    } else if (
      item.type === SEQUENCER
      && prevEl
      && prevEl.type === SEQUENCER
      && item.y === prevEl.y
      && prevEl.x < item.x
      && (item.x - (prevEl.x + prevEl.w)) / SANTISECOND < TRANSITION_APPEARING_INTERVAL
    ) {
      withTransition = true;
      const transitionWithOffset = TRANSITION_TIMELINE_OFFSET + TRANSITION_DEFAULT_DURATION;
      transitionOptions = {
        from: prevEl.i,
        to: item.i,
        start: (prevEl.x + prevEl.w) / SANTISECOND + TRANSITION_TIMELINE_OFFSET,
        end: item.x / SANTISECOND + transitionWithOffset,
      };
      followingElementOptions = {
        id: item.i,
        start: (item.x / SANTISECOND) + transitionWithOffset,
        end: (item.x + item.w) / SANTISECOND + transitionWithOffset,
      };
    }

    return (
      <div
        key={item.i}
        data-grid={{
          h: 1,
          minH: 1,
          maxH: 1,
          i: item.i,
          x: item.x,
          y: item.y,
          w: item.w,
          minW: item.minW,
          maxW: cols - item.x,
        }}
      >
        <PopcornElement
          item={item}
        />
        {withTransition && (
          <button
            title="Animate transition"
            type="button"
            onClick={() => insertTransition(transitionOptions, followingElementOptions)}
          >
            Animate transition
          </button>
        )}
      </div>
    );
  }), [layouts, cols]);

  const onDragStop = (element, oldElement, newElement) => {
    if (oldElement.y !== newElement.y) {
      setLayer(oldElement.i, newElement.y);
    }
    if (oldElement.x !== newElement.x) {
      const start = newElement.x / SANTISECOND;
      const end = start + (newElement.w - newElement.minW) / SANTISECOND + MIN_DURATION;
      updateStartEnd(oldElement.i, start, end);
    }
  };
  const onResizeStop = (element, oldElement, newElement) => {
    if (oldElement.x !== newElement.x || oldElement.w !== newElement.w) {
      const start = newElement.x / SANTISECOND;
      const end = start + (newElement.w - newElement.minW) / SANTISECOND + MIN_DURATION;
      updateStartEnd(oldElement.i, start, end);
    }
  };

  return (
    <div className="elements">
      <ResponsiveGrid
        cols={cols}
        width={width}
        marginTop={1}
        marginLeft={1}
        rowHeight={34}
        preventCollision
        layouts={layouts}
        className="layout"
        maxRows={layersCount}
        components={components}
        onDragStop={onDragStop}
        onResizeStop={onResizeStop}
      />
      <div className="elements-grid">
        {backgroundGrid}
      </div>
    </div>
  );
},
);

PopcornElements.propTypes = {
  width: PropTypes.number.isRequired,
};

export default PopcornElements;
