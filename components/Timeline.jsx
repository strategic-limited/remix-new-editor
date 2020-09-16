import React, { useRef, useEffect } from 'react';
import { observer } from 'mobx-react';
import Grid from '@material-ui/core/Grid';
import SVGInline from 'react-svg-inline';
import classnames from 'classnames';

import useProjectStore from './hooks/useProjectStore';
import useUIStore from './hooks/useUIStore';

import FormSlider from './form/FormSlider';
import Layer from './common/timeline/Layer';
import SortableList from './common/SortableList';
import PlayButton from './common/timeline/PlayButton';
import PlusButton from './common/timeline/PlusButton';
import PlayTime from './common/timeline/PlayTime';
import PopcornElements from './common/timeline/PopcornElements';

import rulerIcon from '../public/static/svgImages/common/ruler.svg';
import TimelineSelector from "./common/timeline/TimelineSelector";

const Timeline = observer(() => {
  const ref = useRef(null);

  const projectStore = useProjectStore();
  const uiStore = useUIStore();

  const [width, setWidth] = React.useState(0);
  const [selection, setSelection] = React.useState(false);
  const [selectionLeft, setSelectionLeft] = React.useState(0);
  const [selectionTop, setSelectionTop] = React.useState(0);
  const [selectionHeight, setSelectionHeight] = React.useState(0);
  const [selectionWidth, setSelectionWidth] = React.useState(0);
  const [layersCoord, setLayersCoord] = React.useState([]);

  const timelineParent = document.querySelector('.timeline-side');

  const {
    time,
    layers,
    elements,
    duration,
    isLoaded,
    addLayer,
    updateTime,
    removeLayer,
    moveElements,
  } = projectStore;

  const { isTimelineOpen, toggleTimeLine } = uiStore;

  const onSortEnd = ({ oldIndex, newIndex }) => {
    if (oldIndex === newIndex) {
      return;
    }
    moveElements(oldIndex, newIndex);
  };

  const handleSetSelectorCoordData = (event) => {
    const currentTargetRect = event.currentTarget.getBoundingClientRect();
    const allLayers = document.querySelectorAll('.react-grid-item');

    allLayers.forEach((layer) => {
      const coords = layer.getBoundingClientRect();
      const parentCoords = timelineParent.getBoundingClientRect();

      if (layersCoord.length >= 1) {
        if (!layersCoord.some((someLayer) => someLayer.id === layer.id)) {
          setLayersCoord([
            ...layersCoord, {
              id: layer.id,
              y: (coords.top - parentCoords.top),
              x: coords.left,
            }
          ]);
        } else {
          const item = layersCoord.find(layerCoord => layerCoord.id === layer.id);

          item.y = (coords.top - parentCoords.top);
          item.x = coords.left;
        }
      } else {
        setLayersCoord([
          ...layersCoord, {
            id: layer.id,
            y: (coords.top - parentCoords.top),
            x: coords.left,
          }
        ]);
      }
    })

    setSelectionTop(event.pageY - currentTargetRect.top);
    setSelectionLeft(event.pageX);
    setSelection(true);
  };

  const handleMoveSelector = (event) => {
    event.preventDefault();

    if (selection) {
      const currentTargetRect = event.currentTarget.getBoundingClientRect();
      const parentCoords = timelineParent.getBoundingClientRect();

      layersCoord.map((layer) => {
        if (
          (layer.x >= selectionLeft && layer.x <= event.pageX) ||
          (layer.y >= selectionTop && layer.y <= (event.pageY - parentCoords.top))
        ) {
          console.log(layer.id);
          updateElement(layer.id, {isActive: true})
        } else {
          console.log('not-selected');
        }
      });

      setSelectionHeight((event.pageY - currentTargetRect.top) - selectionTop);
      setSelectionWidth(event.pageX - selectionLeft);
    }
  };

  const handleResetSelector = () => {
    setSelection(false);
    setSelectionWidth(0);
    setSelectionHeight(0);
  };

  useEffect(() => {
    if (ref.current) {
      setWidth(ref.current.offsetWidth);
    }
  }, []);

  return (
    <div className="timeline">
      <button
        className={classnames('timeline-arrow', { 'timeline-arrow-open': isTimelineOpen })}
        onClick={() => toggleTimeLine(!isTimelineOpen)}
      />

      <Grid container>
        <Grid xs={2} item>
          <Grid container alignItems="center" className="timeline__btns">
            {isLoaded && <PlayButton /> }
            <PlusButton
              onClick={() => addLayer()}
              alt="Add Layer"
              className="timeline-add icon-button"
            />
            <PlayTime />
          </Grid>
        </Grid>
        <Grid item xs={9}>
          {
            isLoaded && width && (
            <FormSlider
              minValue={0}
              withoutInput
              value={time}
              maxValue={duration}
              sliderWidth={width}
              onChange={(value) => updateTime(value)}
              sliderClassName={classnames('timeline-slider', { 'timeline-slider-hidden': !isTimelineOpen })}
            />
            )
          }
        </Grid>
        <Grid item xs={1} />
      </Grid>

      <Grid container className="timeline__line">
        <Grid item xs={2} className="timeline__line-arrow" />
        <Grid item xs={9} className="timeline__line-central">
          <SVGInline
            className="ruler"
            svg={rulerIcon}
          />
        </Grid>
        <Grid item xs={1} className="timeline__line-arrow" />
      </Grid>

      <Grid container className="layers">
        <Grid item xs={2}>
          <SortableList
            className="layers-settings"
            items={layers}
            onSortEnd={onSortEnd}
            component={Layer}
            idField="order"
            onRemove={(item) => removeLayer(item.id)}
          />
        </Grid>
        <Grid
          item
          xs={9}
          ref={ref}
          onMouseDown={handleSetSelectorCoordData}
          onMouseMove={handleMoveSelector}
          onMouseUp={handleResetSelector}
          className="without-side-padding timeline-side"
        >
          { isLoaded && width && <PopcornElements width={width} /> }
          <TimelineSelector
            selection={selection}
            top={selectionTop}
            left={selectionLeft}
            width={selectionWidth}
            height={selectionHeight}
          />
        </Grid>
      </Grid>
    </div>
  );
});

export default Timeline;
