import React, { useCallback, useEffect, useRef } from 'react';
import { observer } from 'mobx-react';
import SVGInline from 'react-svg-inline';
import classnames from 'classnames';

import usePresetStore from '../../hooks/usePresetStore';

import { DEFAULT_FONT_SIZE, DEFAULT_VIDEO_WIDTH } from '../../../lib/constants/project';
import PropTypes from '../../../lib/PropTypes';

import selectIcon from '../../../public/static/images/media/icon-select.svg';
import useMultiselectTemplateStore from '../../hooks/useMultiselectTemplateStore';

const Preview = observer((
  {
    preview,
    activeItem,
    className,
    instantStart,
    needHover,
    overlay,
    onClick,
  }) => {
  const [fontSize, setFontSize] = React.useState(DEFAULT_FONT_SIZE);
  const wrapper = useRef(null);
  const { isPlayed, setPopcorn, playPreset, destroyPopcorn } = usePresetStore();

  const {
    selectedOverlay,
  } = useMultiselectTemplateStore();

  const selectedItem = React.useMemo(() => selectedOverlay === overlay._id, [selectedOverlay]);

  useEffect(() => {
    if (wrapper && activeItem) {
      stop();
    }
  }, [wrapper, activeItem]);

  useEffect(() => () => destroyPopcorn(), []);

  useEffect(() => {
    if (wrapper.current) {
      setFontSize(`${DEFAULT_FONT_SIZE * (wrapper.current.offsetWidth / DEFAULT_VIDEO_WIDTH)}px`);
    }
  }, []);

  const play = useCallback(() => {
    playPreset();
  }, [activeItem]);

  const stop = useCallback(() => {
    destroyPopcorn();
    setPopcorn(wrapper.current);
  }, [activeItem]);

  const onSelectItem = () => {
    // TODO: Create logic for select overlay in TG
  };

  return (
    <div className={classnames('project-data-preview', className, { 'library__item-selected': selectedItem })} ref={wrapper} style={{ fontSize }}>
      {preview && !isPlayed && !instantStart && <img src={preview} className="project-data-preview__img" alt="preview" />}
      {instantStart ? (
        <div className="project-data-preview__unselect" />
      ) : (
        // eslint-disable-next-line jsx-a11y/mouse-events-have-key-events
        <div
          aria-hidden="true"
          role="button"
          tabIndex="0"
          onClick={() => onClick(overlay._id)}
          onMouseEnter={needHover && !isPlayed ? play : undefined}
          onMouseOut={needHover && isPlayed ? stop : undefined}
          style={{ background: needHover ? 'inherit' : null }}
          className={classnames(
            'project-data-preview__button-block',
            { 'project-data-preview__button-bg': !preview && !isPlayed, 'project-data-preview__button-active': isPlayed },
          )}
        >
          { activeItem && !isPlayed && !needHover && (
            <button
              className="project-data-preview__play"
              onClick={play}
            />
          )}
          {needHover && !isPlayed ? (
            <span className="preview__span">{overlay.project.name}</span>
          ) : (
            needHover && (
              <SVGInline
                onClick={onSelectItem}
                component="button"
                className="preview__select"
                svg={selectIcon}
              />
            )
          )}
        </div>
      )}
    </div>
  );
});

Preview.propTypes = {
  preview: PropTypes.string,
  activeItem: PropTypes.shape(),
  className: PropTypes.string,
  needHover: PropTypes.bool,
  overlay: PropTypes.shape({}),
  instantStart: PropTypes.bool,
};

Preview.defaultProps = {
  instantStart: false,
};

export default Preview;
