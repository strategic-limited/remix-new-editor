import React from 'react';
import { observer } from 'mobx-react';
import { Row } from 'reactstrap';
import SVGInline from 'react-svg-inline';
import { useDrag } from 'react-dnd';

import PropTypes from '../../../lib/PropTypes';
import { AcceptedDraggableItems } from '../../../lib/constants/dragNDropConstants';

import useUIStore from '../../hooks/useUIStore';

import AnimatedWindow from '../AnimatedWindow';
import CloseButton from '../CloseButton';

const ElementsPanel = observer(({ items }) => {
  const [{ isDragging }, dragRef] = useDrag({
    item: { type: AcceptedDraggableItems.ELEMENT },
    collect: monitor => ({
      isDragging: !!monitor.isDragging(),
    }),
  });

  console.log(isDragging);

  const {
    checkboxLeft,
    toggleRightBlock,
    toggleLeftBlock,
    prevStateProduce,
    setPrevStateProduce,
  } = useUIStore();

  if (!checkboxLeft) {
    return null;
  }

  if (prevStateProduce) {
    setPrevStateProduce(false);
    return null;
  }

  const onClick = (action) => {
    toggleRightBlock();
    action();
  };

  return (
    <AnimatedWindow isOpen={checkboxLeft}>
      <div className="elements-panel-container">
        <Row className="elements-panel-inner-row">
          {items.map(({ label, icon, action, disabled }) => {
            if (disabled) {
              return;
            }

            return (
              <button
                ref={dragRef}
                key={label}
                className="elements-panel-button"
                disabled={disabled}
                onClick={() => onClick(action)}
                type="button"
              >
                <SVGInline
                  className="elements-panel-icon"
                  classSuffix="-inline"
                  svg={icon}
                  cleanup={['title']}
                />
                <span className="elements-panel-label">{label}</span>
              </button>
            );
          })}
        </Row>
        <CloseButton onClick={() => toggleLeftBlock(false)} />
      </div>
    </AnimatedWindow>
  );
});

ElementsPanel.propTypes = {
  items: PropTypes.arrayOf(PropTypes.shape({
    label: PropTypes.string.isRequired,
    icon: PropTypes.string.isRequired,
    action: PropTypes.func.isRequired,
    disabled: PropTypes.boolean,
  })).isRequired,
};

export default ElementsPanel;
