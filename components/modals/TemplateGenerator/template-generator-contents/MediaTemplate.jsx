import React from 'react';
import classnames from 'classnames';
import SVGInline from 'react-svg-inline';
import { observer } from 'mobx-react';
import { Waypoint } from 'react-waypoint';
import PropTypes from 'prop-types';
import { LIBRARY_TABS } from '../../../../lib/constants/library';
import deselectIcon from '../../../../public/static/images/media/deselect-icon.svg';
import selectIcon from '../../../../public/static/images/media/icon-select.svg';

const MediaTemplate = observer((props) => {
  const {
    type,
    items,
    onSelect,
    onToggleSelect,
    activeBtn,
    hasMore,
    hasData,
    fetchItems,
  } = props;

  const uploadNewItems = () => {
    fetchItems({ source: activeBtn, isScrolling: true });
  };

  const Element = (item) => {
    switch (type) {
      case LIBRARY_TABS.VIDEO: {
        const videoProps = {};
        if (item.poster) {
          videoProps.poster = item.poster;
        }
        return <video src={item.preview || item.url} {...videoProps}><track /></video>;
      }
      default: {
        return <img src={item.preview || item.url} alt={item.title} />;
      }
    }
  };

  const renderActions = React.useCallback((item) => (
    <React.Fragment>
      <div className="library__item-top template__item-top">
        <button
          className="library__item-select"
          onClick={e => onToggleSelect(e, item)}
        >
          <SVGInline
            className="library__item-top-icon"
            svg={item.selected ? deselectIcon : selectIcon}
          />
        </button>
      </div>
      <button
        className={classnames('template__item-preview',
          { 'template__item-selected': !hasData && !item.selected })}
        onClick={() => { /* todo something */ }}
      >
        Preview
      </button>
    </React.Fragment>
  ), [activeBtn, onSelect]);

  const getTitle = (item) => {
    if (item.photographer) {
      return `Photo by ${item.photographer}`;
    }

    if (item.tags) {
      const [tag] = Array.isArray(item.tags) ? item.tags : item.tags.split(',');
      const newTag = tag || 'Video';

      return `${newTag[0].toUpperCase() + newTag.slice(1)} by ${item.user}`;
    } else {
      return item.title || `Untitled ${type.toLowerCase()}`;
    }
  };

  return (
    <div className={classnames('library__items', 'template__items', `library__items--${type.toLowerCase()}`)}>
      <>
        {
          items.length ? items.map(item => (
            // eslint-disable-next-line max-len
            // eslint-disable-next-line jsx-a11y/click-events-have-key-events,jsx-a11y/no-static-element-interactions
            <div
              key={item._id || item.url}
              className={classnames('library__item', { 'library__item-selected': item.selected })}
              onClick={e => onToggleSelect(e, item)}
            >
              {Element(item)}
              <div className="library__item-actions">
                <span>{item.name || getTitle(item)}</span>
                {renderActions(item)}
              </div>
            </div>
          )) : null
        }
        {hasMore && <Waypoint bottomOffset="3%" onEnter={uploadNewItems} />}
      </>
    </div>
  );
});

MediaTemplate.propTypes = {
  items: PropTypes.arrayOf(PropTypes.shape({
    _id: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.number,
    ]),
    url: PropTypes.string.isRequired,
    title: PropTypes.string,
  })),
  onSelect: PropTypes.func.isRequired,
  onToggleSelect: PropTypes.func.isRequired,
  activeBtn: PropTypes.string.isRequired,
  fetchItems: PropTypes.func.isRequired,
  hasMore: PropTypes.bool.isRequired,
  type: PropTypes.string.isRequired,
  hasData: PropTypes.bool.isRequired,
};

export default MediaTemplate;
