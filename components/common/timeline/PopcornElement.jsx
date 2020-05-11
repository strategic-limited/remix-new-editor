import React, { useEffect, useRef } from 'react';
import classnames from 'classnames';
import { observer } from 'mobx-react';
import Grid from '@material-ui/core/Grid/Grid';

import useProjectStore from '../../hooks/useProjectStore';
import PropTypes from '../../../lib/PropTypes';
import { addDeleteListener, removeDeleteListener, addSelectListener, removeSelectListener } from '../../../lib/mitt/emitter';

import { POPCORN_ELEMENT_TYPES } from '../../../lib/constants/popcorn';
import { NONE_CLASS, ANIMATION_TYPES } from '../../../lib/constants/animations';


const PopcornElement = observer(({ item }) => {
  const projectStore = useProjectStore();
  const gridElementRef = useRef();

  const { updateAnimation, releaseElement } = projectStore;

  let rest = {};

  const selectItem = () => {
    addDeleteListener(gridElementRef.current, item.i);
    removeSelectListener(gridElementRef.current, item.i);
  };

  useEffect(() => () => removeDeleteListener(gridElementRef.current, item.i), [item.i]);
  useEffect(() => () => removeSelectListener(gridElementRef.current, item.i), [item.i]);
  const getGridItem = (animationType) => {
    switch (item.type) {
      case POPCORN_ELEMENT_TYPES.TEXT: {
        const animated = item.animation && item.animation[animationType]
          && item.animation[animationType].type !== NONE_CLASS;
        return (
          <Grid
            xs={4}
            item
            className={classnames('popcorn-element-part',
              { [`${animationType}-animation-element`]: animated })}
          >
            {animated && (
              <button className="icon-button" onClick={() => updateAnimation(animationType)}>
                x
              </button>
            )}
          </Grid>
        );
      }
      default: {
        return null;
      }
    }
  };


  rest = {
    onClick: () => {
      if (Object.values(POPCORN_ELEMENT_TYPES).includes(item.type)) {
        addDeleteListener(gridElementRef.current, item.i);
        addSelectListener(gridElementRef.current, item.i, { once: true });
      } else {
        addDeleteListener(gridElementRef.current, item.i);
        releaseElement();
      }
    },
  };

  return (
    <Grid
      container
      className="popcorn-element"
      onClick={selectItem}
      ref={gridElementRef}
      tabIndex={-1}
      {...rest}
    >
      <span className="popcorn-element-name">
        {item.title || item.htmlText || item.type}
      </span>
      {getGridItem(ANIMATION_TYPES.IN)}
      {getGridItem(ANIMATION_TYPES.IDLE)}
      {getGridItem(ANIMATION_TYPES.OUT)}
    </Grid>
  );
});

PopcornElement.propTypes = {
  item: PropTypes.shape({
    animation: PropTypes.shape({}),
    i: PropTypes.string.isRequired,
    type: PropTypes.string.isRequired,
  }).isRequired,
};

export default PopcornElement;
