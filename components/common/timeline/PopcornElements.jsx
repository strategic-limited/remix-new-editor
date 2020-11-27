// import React from 'react';
// import { observer } from 'mobx-react';
// import classnames from 'classnames';
//
// import PopcornElement from './PopcornElement';
// import ResponsiveGrid from '../../form/grids/ResponsiveGrid';
// import { TRANSITION_TIMELINE_OFFSET } from '../../../lib/constants/settings/video-transition';
//
// import PropTypes from '../../../lib/PropTypes';
// import { selectItem } from '../../../lib/mitt/emitter';
//
// import useProjectStore from '../../hooks/useProjectStore';
//
// import { SANTISECOND, FRACTIONAL_NUMBER } from '../../../lib/constants/project';
// import { MIN_DURATION, POPCORN_ELEMENT_TYPES, SEQUENCER } from '../../../lib/constants/popcorn';
// import { NONE_CLASS } from '../../../lib/constants/animations';
// import { DEFAULT_SETTINGS } from '../../../lib/constants/settings';
// import { ASSET_TYPES } from '../../../lib/constants/media';
//
// import { getTransitionButtons } from '../../../lib/utils/timeline';
// import TransitionButton from './TransitionButton';
//
// const PopcornElements = observer(({ width }) => {
//   const projectStore = useProjectStore();
//
//   const {
//     duration: cols,
//     updateElementFromTimeline,
//     elements,
//     layers,
//     addElement,
//     updateVideoDuration,
//     projectData,
//   } = projectStore;
//
//   const layersCount = React.useMemo(() => layers.length, [layers.length]);
//
//   if (!layersCount) {
//     return null;
//   }
//
//   const getExtraDuration = React.useCallback((animation, outDuration) => { // нужно
//     if (animation && animation.out && animation.out.duration && animation.out.type !== NONE_CLASS) {
//       return animation.out.duration;
//     }
//     if (outDuration) {
//       return outDuration;
//     }
//     return 0;
//   }, []);
//
//   const getEnd = React.useCallback((end, animation, outDuration) => { // нужно
//     end += getExtraDuration(animation, outDuration);
//     return end;
//   }, [getExtraDuration]);
//
//   const insertTransition = async ({ transition, element }) => {
//     const transitionDuration = +((transition.end - transition.start).toFixed(2));
//     transition.start = +(transition.start.toFixed(2)) + TRANSITION_TIMELINE_OFFSET;
//     transition.end = +(transition.end.toFixed(2)) + TRANSITION_TIMELINE_OFFSET;
//
//     const elementsForUpdate = [];
//     const elementsEnds = [];
//     let animationOut = 0;
//     let itemStartAfterToVideo = null;
//
//     const currentLayer = elements.filter(item => item.id === element.id);
//
//     projectData.media.forEach((media) => {
//       media.tracks.map((track) => {
//         track.trackEvents.forEach(trackEvent => {
//           if (trackEvent.track === currentLayer[0].track) {
//             elementsEnds.push(trackEvent.popcornOptions.end);
//             if ((element.end - transitionDuration) <= trackEvent.popcornOptions.start) {
//               elementsForUpdate.push(trackEvent);
//               if (trackEvent.popcornOptions.animation && trackEvent.popcornOptions.animation.out) {
//                 animationOut += trackEvent.popcornOptions.animation.out.duration;
//               }
//             }
//           }
//         });
//         return null;
//       });
//     });
//
//     if (elementsForUpdate && elementsForUpdate.length) {
//       elementsForUpdate.forEach(item => {
//         if (item.popcornOptions.start <= itemStartAfterToVideo || !itemStartAfterToVideo) {
//           itemStartAfterToVideo = item.popcornOptions.start;
//         }
//       });
//     }
//
//     if (element.end > itemStartAfterToVideo) {
//       if (cols < (Math.max(...elementsEnds)
//         + transitionDuration + animationOut) * SANTISECOND) {
//         await updateVideoDuration((cols / SANTISECOND) + transitionDuration);
//       }
//
//       if (elementsForUpdate && elementsForUpdate.length) {
//         elementsForUpdate.forEach(item => (
//           updateElementFromTimeline({
//             needUpdateStartEnd: true,
//             elementId: item.id,
//             start: item.popcornOptions.start + transitionDuration,
//             end: item.popcornOptions.end + transitionDuration,
//           })));
//       }
//     }
//
//     await updateElementFromTimeline({
//       needUpdateStartEnd: true,
//       elementId: element.id,
//       start: transition.end + TRANSITION_TIMELINE_OFFSET,
//       end: (element.end - element.start) + transition.end,
//     });
//     await addElement({
//       ...DEFAULT_SETTINGS[POPCORN_ELEMENT_TYPES.VIDEO_TRANSITION],
//       ...transition,
//     });
//   };
//
//   const backgroundGrid = React.useMemo(() => { // не нужно !!!!!!!!!!
//     const arr = [];
//     for (let i = 0; i < layersCount; i++) {
//       arr.push(i);
//     }
//     return arr.map((value) => <div className="element-row" key={`background-${value}`} />);
//   }, [layersCount]);
//
//   const layouts = React.useMemo(() => elements.map(element => {
//     const {
//       popcornOptions,
//       popcornOptions: { id: i, start, animation, title, outDuration, duration, kind },
//       type,
//       dimensions,
//     } = element;
//
//     let { popcornOptions: { end } } = element;
//
//     if (kind === ASSET_TYPES.PERSONALIZED_VOICE && duration < 1) {
//       end = start + (cols / FRACTIONAL_NUMBER > 1 ? cols / FRACTIONAL_NUMBER : 1);
//     }
//
//     const layer = layers.find(item => item.id === element.track);
//     const x = start * SANTISECOND;
//     const w = (getEnd(end, animation, outDuration) - start) * SANTISECOND;
//
//     let maxW = cols - x;
//
//     if (type === SEQUENCER) {
//       maxW = duration * SANTISECOND;
//     }
//
//     return {
//       ...popcornOptions,
//       i,
//       x,
//       w,
//       h: 1,
//       type,
//       minH: 1,
//       maxH: 1,
//       animation,
//       title,
//       y: layer.order,
//       maxW,
//       minW: (MIN_DURATION + getExtraDuration(animation, outDuration)) * SANTISECOND,
//       layer,
//       dimensions,
//       isResizable: type !== POPCORN_ELEMENT_TYPES.JSON_TRANSITION
//         && kind !== ASSET_TYPES.PERSONALIZED_VOICE
//         && type !== POPCORN_ELEMENT_TYPES.VIDEO_TRANSITION,
//     };
//   }), [cols, elements, getEnd, getExtraDuration, layers]);
//
//   const components = React.useMemo(() => layouts.map((item, index, items) => {
//     const transitionButtons = getTransitionButtons(item, index, items);
//
//     return (
//       <div
//         className={classnames('timeline-grid-item', item.type)}
//         key={item.i}
//         data-grid={{
//           h: 1,
//           minH: 1,
//           maxH: 1,
//           i: item.i,
//           x: item.x,
//           y: item.y,
//           w: item.w,
//           minW: item.minW,
//           maxW: item.maxW,
//         }}
//       >
//         <PopcornElement item={item} />
//         {transitionButtons && transitionButtons.length
//           ? transitionButtons.map(({ transition, element, type, key, from, to }) => (
//             <TransitionButton
//               key={key}
//               type={type}
//               onClick={() => insertTransition({ transition, element })}
//               from={from}
//               to={to}
//             />
//           ))
//           : null}
//       </div>
//     );
//   }), [layouts]);
//
//   const onDragStop = (element, oldElement, newElement) => {
//     selectItem({ type: 'click' }, newElement.i);
//     const needUpdateLayer = oldElement.y !== newElement.y;
//     const needUpdateStartEnd = oldElement.x !== newElement.x;
//     let start;
//     let end;
//     if (needUpdateStartEnd) {
//       start = newElement.x / SANTISECOND;
//       end = start + (newElement.w - newElement.minW) / SANTISECOND + MIN_DURATION;
//     }
//     if (needUpdateStartEnd || needUpdateLayer) {
//       updateElementFromTimeline({
//         end,
//         start,
//         needUpdateLayer,
//         needUpdateStartEnd,
//         elementId: oldElement.i,
//         layerLevel: newElement.y,
//       });
//     }
//   };
//
//   const onResizeStop = (element, oldElement, newElement) => {
//     if (oldElement.x !== newElement.x || oldElement.w !== newElement.w) {
//       const start = newElement.x / SANTISECOND;
//       const end = start + (newElement.w - newElement.minW) / SANTISECOND + MIN_DURATION;
//       updateElementFromTimeline({ needUpdateStartEnd: true, elementId: oldElement.i, start, end });
//     }
//   };
//
//   return (
//     <div className="elements">
//       <ResponsiveGrid
//         cols={cols}
//         width={width}
//         marginTop={1}
//         marginLeft={1}
//         rowHeight={34}
//         preventCollision
//         layouts={layouts}
//         className="layout"
//         maxRows={layersCount}
//         components={components}
//         onDragStop={onDragStop}
//         onResizeStop={onResizeStop}
//       />
//       <div className="elements-grid">
//         {backgroundGrid}
//       </div>
//     </div>
//   );
// },
// );
//
// PopcornElements.propTypes = {
//   width: PropTypes.number.isRequired,
// };
//
// export default PopcornElements;




// new timeline
import React, {useMemo, useState} from 'react';
import { observer } from 'mobx-react';
import PropTypes from 'prop-types';
import moment from 'moment';
import _ from 'lodash';
import Timeline from 'timeline/lib/index';
import classnames from 'classnames';

import useProjectStore from '../../hooks/useProjectStore';
import { ASSET_TYPES } from '../../../lib/constants/media';
import { FRACTIONAL_NUMBER, SANTISECOND } from '../../../lib/constants/project';
import { MIN_DURATION, POPCORN_ELEMENT_TYPES, SEQUENCER } from '../../../lib/constants/popcorn';
import { NONE_CLASS } from '../../../lib/constants/animations';
import { DEFAULT_SETTINGS } from '../../../lib/constants/settings';
import { getTransitionButtons } from '../../../lib/utils/timeline';
import { LOWER_THIRDS_DURATION } from '../../../lib/constants/lowerThirds';

import PopcornElement from './PopcornElement';
import { TRANSITION_TIMELINE_OFFSET } from '../../../lib/constants/settings/video-transition';
import TransitionButton from './TransitionButton';
import {selectItem} from "../../../lib/mitt/emitter";

const DemoTimeline = observer(({ startDate, endDate, startDateWithZoom, endDateWithZoom, sortableWidth }) => {
  const [selectedItems, setSelectedItems] = useState([]);

  const {
    changeDuration,
    layers,
    elements,
    duration: cols,
    projectData,
    updateVideoDuration,
    updateElementFromTimeline,
    addElement,
    releaseElement,
    activeElementId,
  } = useProjectStore();

  const layersCount = React.useMemo(() => layers.length, [layers.length]);

  if (!layersCount) {
    return null;
  }

  const getExtraDuration = React.useCallback((animation, outDuration) => {
    if (animation && animation.out && animation.out.duration && animation.out.type !== NONE_CLASS) {
      return animation.out.duration;
    }
    if (outDuration) {
      return outDuration;
    }
    return 0;
  }, []);

  const getEnd = React.useCallback((end, animation, outDuration) => {
    end += getExtraDuration(animation, outDuration);
    return end;
  }, [getExtraDuration]);

  const insertTransition = async ({ transition, element }) => {
    const transitionDuration = +((transition.end - transition.start).toFixed(2));
    transition.start = +(transition.start.toFixed(2)) + TRANSITION_TIMELINE_OFFSET;
    transition.end = +(transition.end.toFixed(2)) + TRANSITION_TIMELINE_OFFSET;

    const elementsForUpdate = [];
    const elementsEnds = [];
    let animationOut = 0;
    let itemStartAfterToVideo = null;

    const currentLayer = elements.filter(item => item.id === element.id);

    projectData.media.forEach((media) => {
      media.tracks.map((track) => {
        track.trackEvents.forEach(trackEvent => {
          if (trackEvent.track === currentLayer[0].track) {
            elementsEnds.push(trackEvent.popcornOptions.end);
            if ((element.end - transitionDuration) <= trackEvent.popcornOptions.start) {
              elementsForUpdate.push(trackEvent);
              if (trackEvent.popcornOptions.animation && trackEvent.popcornOptions.animation.out) {
                animationOut += trackEvent.popcornOptions.animation.out.duration;
              }
            }
          }
        });
        return null;
      });
    });

    if (elementsForUpdate && elementsForUpdate.length) {
      elementsForUpdate.forEach(item => {
        if (item.popcornOptions.start <= itemStartAfterToVideo || !itemStartAfterToVideo) {
          itemStartAfterToVideo = item.popcornOptions.start;
        }
      });
    }

    if (element.end > itemStartAfterToVideo) {
      if (cols < (Math.max(...elementsEnds)
        + transitionDuration + animationOut) * SANTISECOND) {
        await updateVideoDuration((cols / SANTISECOND) + transitionDuration);
      }

      if (elementsForUpdate && elementsForUpdate.length) {
        elementsForUpdate.forEach(item => (
          updateElementFromTimeline({
            needUpdateStartEnd: true,
            elementId: item.id,
            start: item.popcornOptions.start + transitionDuration,
            end: item.popcornOptions.end + transitionDuration,
          })));
      }
    }

    await updateElementFromTimeline({
      needUpdateStartEnd: true,
      elementId: element.id,
      start: transition.end + TRANSITION_TIMELINE_OFFSET,
      end: (element.end - element.start) + transition.end,
    });
    await addElement({
      ...DEFAULT_SETTINGS[POPCORN_ELEMENT_TYPES.VIDEO_TRANSITION],
      ...transition,
    });
  };

  const layouts = React.useMemo(() => elements.map(element => {
    const {
      popcornOptions,
      popcornOptions: { id, start, animation, title, outDuration, duration, kind },
      type,
    } = element;

    let { popcornOptions: { end } } = element;

    if (kind === ASSET_TYPES.PERSONALIZED_VOICE && duration < 1) {
      end = start + (cols / FRACTIONAL_NUMBER > 1 ? cols / FRACTIONAL_NUMBER : 1);
    }

    let maxDuration = null;

    if (type === SEQUENCER) {
      maxDuration = duration * SANTISECOND;
    }

    const layer = layers.find(item => item.id === element.track);
    const timeStart = moment(startDate.diff(0) + start * 1000);
    let timeEnd = moment(startDate.diff(0) + end * 1000);

    if (animation?.out?.duration) {
      timeEnd = moment(timeEnd.diff(0) + animation.out.duration * 1000);
    } else if (type === POPCORN_ELEMENT_TYPES.JSON_ANIMATION) {
      timeEnd = moment(timeEnd.diff(0) + LOWER_THIRDS_DURATION * 1000);
    }

    return {
      ...popcornOptions,
      i: id,
      key: id,
      start: timeStart,
      end: timeEnd,
      type,
      animation,
      color: '#363651',
      title,
      row: layer.order,
      maxDuration,
      minDuration: (MIN_DURATION + getExtraDuration(animation, outDuration)) * SANTISECOND,
      isResizable: type !== POPCORN_ELEMENT_TYPES.JSON_TRANSITION
        && kind !== ASSET_TYPES.PERSONALIZED_VOICE
        && type !== POPCORN_ELEMENT_TYPES.VIDEO_TRANSITION,
    };
  }), [cols, elements, getEnd, getExtraDuration, layers]);

  const components = React.useMemo(() => layouts.map((item, index, array) => {
    const transitionButtons = getTransitionButtons(item, index, array);
    item.render = (props) => (
      <span className={classnames('timeline-grid-item', item.type)} {...props}>
        <PopcornElement item={item} />
        {transitionButtons && transitionButtons.length
          ? transitionButtons.map(({ transition, element, type, key, from, to }) => (
            <TransitionButton
              key={key}
              type={type}
              onClick={() => insertTransition({ transition, element })}
              from={from}
              to={to}
            />
          ))
          : null}
      </span>
    );
    return item;
  }), [layouts]);

  const groups = useMemo(() => {
    if (layers.length) {
      return layers.map((item, i) => ({ id: Number(i) }));
    } else {
      return [];
    }
  }, [layers]);

  const changeTimelineDuration = value => {
    changeDuration(value.diff(startDate) / 1000);
  };

  const handleRowClick = () => setSelectedItems([]);

  const handleInteraction = (type, changes, newElements) => {
    switch (type) {
      case Timeline.changeTypes.oneItemSelected: {
        changes.e.stopPropagation();
        const newSelection = selectedItems.slice();
        const idx = selectedItems.indexOf(changes.item.id);
        if (idx > -1) {
          newSelection.splice(idx, 1);
          if (activeElementId === changes.item.id) {
            releaseElement();
          }
        } else {
          newSelection.push(changes.item.key);
          if (Object.values(POPCORN_ELEMENT_TYPES).includes(changes.item.type)) {
            selectItem(changes.e, changes.item.i);
          }
        }
        setSelectedItems(newSelection);
        break;
      }
      case Timeline.changeTypes.dragStart:
      case Timeline.changeTypes.resizeStart: {
        return selectedItems;
      }
      case Timeline.changeTypes.dragEnd:
      case Timeline.changeTypes.resizeEnd: {
        const returnSelectedItems = [];
        newElements.forEach(item => {
          let needUpdateLayer = false;
          let needUpdateStartEnd = false;
          let start;
          let end;

          if (!item.notSelected) {
            returnSelectedItems.push(item.key);
          }

          if (item.isUpdatedRow) {
            needUpdateLayer = true;
          }
          if (item.isUpdatedStartEnd) {
            needUpdateStartEnd = true;
            start = item.start.diff(startDate) / 1000;

            if (item.animation?.out?.duration) {
              end = (item.end.diff(startDate) - item.animation?.out?.duration * 1000) / 1000;
            } else if (item.type === POPCORN_ELEMENT_TYPES.JSON_ANIMATION) {
              end = (item.end.diff(startDate) - LOWER_THIRDS_DURATION * 1000) / 1000;
            } else {
              end = item.end.diff(startDate) / 1000;
            }
          }

          if (needUpdateLayer || needUpdateStartEnd) {
            updateElementFromTimeline({
              end,
              start,
              needUpdateLayer,
              needUpdateStartEnd,
              elementId: item.id,
              layerLevel: item.row,
            });
          }
        });
        setSelectedItems(returnSelectedItems);
        break;
      }
      case Timeline.changeTypes.itemsSelected: {
        setSelectedItems(_.map(changes, 'key'));
        break;
      }
      default:
        return changes;
    }
  };

  if (startDateWithZoom && endDateWithZoom) {
    return (
      <Timeline
        shallowUpdateCheck
        items={components}
        groups={groups}
        startDate={startDateWithZoom}
        endDate={endDateWithZoom}
        originalStartDate={startDate}
        originalEndDate={endDate}
        selectedItems={selectedItems}
        showCursorTime
        itemHeight={35}
        onInteraction={handleInteraction}
        onRowClick={handleRowClick}
        componentId="timeline-block"
        updateEndDate={changeTimelineDuration}
        layersNumber={layersCount}
        offsetLeft={sortableWidth}
        // offsetLeft - is necessary in order to make a multi-selection correctly.
        // This value shows us the distance of the timeline to the left edge of the browser window.
      />
    );
  }
  return null;
});

DemoTimeline.propTypes = {
  items: PropTypes.arrayOf(PropTypes.shape({
    key: PropTypes.string.isRequired,
    title: PropTypes.string,
    row: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.number,
    ]).isRequired,
    start: PropTypes.shape().isRequired,
    end: PropTypes.shape().isRequired,
    minDuration: PropTypes.number, // in ms
    isResizable: PropTypes.bool,
  })),
};

export default DemoTimeline;
