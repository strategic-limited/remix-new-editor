import React from 'react';
import classnames from 'classnames';
import SVGInline from 'react-svg-inline';
import PropTypes from 'prop-types';

import deselectIcon from '../../../public/static/images/media/deselect-icon.svg';
import selectIcon from '../../../public/static/images/media/icon-select.svg';

export const VideoTemplate = ({ item }) => {
  const videoProps = {};
  if (item.poster) {
    videoProps.poster = item.poster;
  }
  return (
    <div
      key={item._id || item.url}
      className={classnames('library__item', { 'library__item-selected': item.selected })}
      onClick={() => {
      // todo function to select item
      }}
      aria-hidden="true"
      role="button"
      tabIndex="0"
    >
      <video src={item.preview || item.url} {...videoProps}>
        <track />
      </video>
      <div className="library__item-actions">
        <span>{item.name || item.title || 'Untitled video'}</span>
        <div className="library__item-top template__item-top">
          <button
            className="library__item-select"
            onClick={() => {
            // todo select item for button
            }}
          >
            <SVGInline
              className="library__item-top-icon"
              svg={item.selected ? deselectIcon : selectIcon}
            />
          </button>
        </div>
        <button
          className={classnames('template__item-preview')}
          onClick={() => {
          // todo: add logic for preview
          }}
        >
                  Preview
        </button>
      </div>
    </div>
  );
};

VideoTemplate.propTypes = {
  item: PropTypes.shape({
    _id: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.number,
    ]).isRequired,
    title: PropTypes.string,
    url: PropTypes.string,
    name: PropTypes.string,
    selected: PropTypes.bool,
    preview: PropTypes.string,
    poster: PropTypes.string,
  }).isRequired,
};
