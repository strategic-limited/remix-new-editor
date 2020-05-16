import React from 'react';
import { animated, useTransition } from 'react-spring';

import CloseButton from './CloseButton';

const CloseWindow = ({ children, isOpen, onClose, style, isArrow = true }) => {
  const transitions = useTransition(isOpen, null, {
    from: { transform: 'translateX(-100%)', opacity: '0' },
    enter: { transform: 'translateX(0%)', opacity: '1' },
    leave: { transform: 'translateX(-100%)', opacity: '0' },
  });

  return transitions.map(({ item, key, props }) => (
    item && (
    <animated.div
      key={key}
      style={{ ...props, position: 'relative', width: '100%', height: '100%', ...style }}
    >
      {children}
      {isArrow && <CloseButton onClick={onClose} />}
    </animated.div>
    )
  ));
};

export default CloseWindow;
