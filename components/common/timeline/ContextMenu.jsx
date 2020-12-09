import React, { useMemo } from 'react';
import { observer } from 'mobx-react';
import { useWindowSize } from '@react-hook/window-size';

import useProjectStore from '../../hooks/useProjectStore';
import { contextButtons } from '../../../lib/constants/timelineContextMenu';

const ContextMenu = observer(() => {
  const {
    copiedItem,
    projectData,
    addElement,
    activeRowId,
    timeOnClick,
    setContextMenu,
    contextMenu,
    setCopiedItem,
    activeElementId,
  } = useProjectStore();

  const [windowWidth] = useWindowSize();

  const buttonStyles = {
    height: 33,
  };

  const menuStyles = useMemo(() => {
    const menuWidth = 200;
    const menuHeight = buttonStyles.height * contextMenu.buttons.length;
    let menuLeft = contextMenu.posX;
    if (windowWidth < contextMenu.posX + menuWidth) {
      menuLeft -= menuWidth;
    }

    return {
      width: menuWidth,
      left: menuLeft,
      top: contextMenu.posY - menuHeight,
      height: menuHeight,
    };
  }, [contextMenu, windowWidth]);

  const paste = () => {
    if (projectData.media && projectData.media.length) {
      projectData.media.forEach((media) => {
        media.tracks.forEach((track) => {
          track.trackEvents.forEach(trackEvent => {
            if (trackEvent.id === copiedItem) {
              const itemDuration = trackEvent.popcornOptions.end
                - trackEvent.popcornOptions.start;
              addElement({
                ...trackEvent.popcornOptions,
                type: trackEvent.type,
                track: activeRowId,
                blendMode: null,
                opacity: null,
                id: null,
                start: timeOnClick || null,
                end: timeOnClick ? timeOnClick + itemDuration : null,
              });
            }
          });
        });
      });
    }
    setContextMenu({ isOpen: false });
  };

  const copy = () => {
    setCopiedItem(activeElementId);
    setContextMenu({ isOpen: false });
  };

  return (
    <div className="context-menu" style={menuStyles}>
      {contextMenu?.isClickOnRow && copiedItem ? (
        <button onClick={paste} className="context-menu__button" style={buttonStyles}>{contextButtons.PASTE}</button>
      ) : (
        <button onClick={copy} className="context-menu__button" style={buttonStyles}>{contextButtons.COPY}</button>
      )}
    </div>
  );
});

export default ContextMenu;
