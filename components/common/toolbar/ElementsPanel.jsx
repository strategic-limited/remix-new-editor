import React, { useRef } from 'react';
import { observer } from 'mobx-react';
import { Row } from 'reactstrap';
import SVGInline from 'react-svg-inline';

import PropTypes from '../../../lib/PropTypes';

import useUIStore from '../../hooks/useUIStore';

import AnimatedWindow from '../AnimatedWindow';
import CloseButton from '../CloseButton';

const ElementsPanel = observer(({ items }) => {
  const containerRef = useRef();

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

  const scroll = (action) => {
    if (containerRef) {
      if (action === 'bottom') {
        containerRef.current.scrollBy(0, 100);
      } else {
        containerRef.current.scrollBy(0, -100);
      }
    }
  };

  return (
    <AnimatedWindow isOpen={checkboxLeft}>
      <div className="elements-panel-container" ref={containerRef}>
        <CloseButton className="elements-scroll-up" onClick={() => scroll()} />
        <CloseButton className="elements-scroll-bottom" onClick={() => scroll('bottom')} />

        <Row className="elements-panel-inner-row">
          {items.map(({ label, icon, action, disabled }) => {
            if (disabled) {
              return;
            }

            return (
              <button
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
