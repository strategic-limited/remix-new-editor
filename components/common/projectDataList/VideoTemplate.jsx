import React, { useEffect, useMemo } from 'react';
import classnames from 'classnames';
import SVGInline from 'react-svg-inline';
import PropTypes from 'prop-types';
import { observer } from 'mobx-react';

import deselectIcon from '../../../public/static/images/media/deselect-icon.svg';
import selectIcon from '../../../public/static/images/media/icon-select.svg';
import useMultiselectTemplateStore from '../../hooks/useMultiselectTemplateStore';

export const VideoTemplate = observer(({ item, onToggleSelect }) => {
  const videoProps = {};
  if (item?.poster) {
    videoProps.poster = item.poster;
  }

  const {
    selectedIds,
  } = useMultiselectTemplateStore();
  console.log('render VideoTemplate');

  useEffect(() => {
    console.log(selectedIds);
  }, []);

  const itemWithSelect = useMemo(() => {
    if (selectedIds.length > 0 && selectedIds.includes(item._id)) {
      item.selected = true;
    } else {
      item.selected = false;
    }
    return item;
  }, [selectedIds.length]);

  return (
    <div
      key={itemWithSelect._id || itemWithSelect.url}
      className={classnames('library__item', { 'library__item-selected': itemWithSelect.selected })}
      onClick={() => {
      // todo function to select item
      }}
      aria-hidden="true"
      role="button"
      tabIndex="0"
    >
      <video src={itemWithSelect.preview || itemWithSelect.url} {...videoProps}>
        <track />
      </video>
      <div className="library__item-actions">
        <span>{itemWithSelect.name || itemWithSelect.title || 'Untitled video'}</span>
        <div className="library__item-top template__item-top">
          <button
            className="library__item-select"
            onClick={(e) => onToggleSelect(e, itemWithSelect)}
          >
            <SVGInline
              className="library__item-top-icon"
              svg={itemWithSelect.selected ? deselectIcon : selectIcon}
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
});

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
  onToggleSelect: PropTypes.func.isRequired,
};
