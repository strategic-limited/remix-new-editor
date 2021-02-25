import React, { useCallback, useEffect, useRef } from 'react';
import { observer } from 'mobx-react';
import SVGInline from 'react-svg-inline';
import classnames from 'classnames';

import usePresetStore from '../../hooks/usePresetStore';

import { DEFAULT_FONT_SIZE, DEFAULT_VIDEO_WIDTH } from '../../../lib/constants/project';
import PropTypes from '../../../lib/PropTypes';

import selectIcon from '../../../public/static/images/media/icon-select.svg';

const Preview = observer((
  {
    preview,
    activeItem,
    className,
    instantStart,
    importantClassName,
    isTemplateGenerator,
    overlay,
  }) => {
  const [fontSize, setFontSize] = React.useState(DEFAULT_FONT_SIZE);
  const wrapper = useRef(null);
  const { isPlayed, setPopcorn, playPreset, destroyPopcorn } = usePresetStore();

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
    <div className={classnames(importantClassName || 'project-data-preview', className)} ref={wrapper} style={{ fontSize }}>
      {preview && !isPlayed && !instantStart && <img src={preview} className="project-data-preview__img" alt="preview" />}
      {instantStart ? (
        <div className="project-data-preview__unselect" />
      ) : (
        // eslint-disable-next-line jsx-a11y/mouse-events-have-key-events
        <div
          onMouseEnter={isTemplateGenerator && !isPlayed && play}
          onMouseOut={isTemplateGenerator && isPlayed && stop}
          style={{ background: isTemplateGenerator ? 'inherit' : null }}
          className={classnames(
            'project-data-preview__button-block',
            { 'project-data-preview__button-bg': !preview && !isPlayed, 'project-data-preview__button-active': isPlayed },
          )}
        >
          { activeItem && !isPlayed && !isTemplateGenerator && (
            <button
              className="project-data-preview__play"
              onClick={play}
            />
          )}
          {isTemplateGenerator && !isPlayed ? (
            <>
              <span className="project-data-preview__span">{overlay.project.name}</span>
            </>
          ) : (
            <>
              {isTemplateGenerator && (
                <SVGInline
                  onClick={onSelectItem}
                  component="button"
                  className="project-data-preview__select"
                  svg={selectIcon}
                />
              )}
            </>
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
  importantClassName: PropTypes.string,
  isHover: PropTypes.bool,
  overlay: PropTypes.shape(),
  instantStart: PropTypes.bool,
};

Preview.defaultProps = {
  instantStart: false,
};

export default Preview;
