import React from 'react';
import classnames from 'classnames';
import SVGInline from 'react-svg-inline';
import { observer } from 'mobx-react';
import { Waypoint } from 'react-waypoint';
import PropTypes from 'prop-types';
import deselectIcon from '../../../../public/static/images/media/deselect-icon.svg';
import selectIcon from '../../../../public/static/images/media/icon-select.svg';
import { getTitle } from '../../../../lib/constants/library';

const MediaTemplate = observer((props) => {
  const {
    type,
    items,
    onToggleSelect,
    activeBtn,
    hasMore,
    fetchItems,
  } = props;

  const uploadNewItems = () => {
    fetchItems({ source: activeBtn, isScrolling: true });
  };

  return (
    <div className={classnames('library__items', 'template__items', `library__items--${type.toLowerCase()}`)}>
      <>
        {
          items.length ? items.map(item => (
            <div
              key={item._id || item.url}
              className={classnames('library__item', { 'library__item-selected': item.selected })}
              onClick={e => onToggleSelect(e, item)}
              aria-hidden="true"
              role="button"
              tabIndex="0"
            >
              <video src={item.preview || item.url} poster={item?.poster}><track /></video>
              <div className="library__item-actions">
                <span>{item.name || getTitle(item, type)}</span>
                <>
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
                    className={classnames('template__item-preview')}
                    onClick={() => { /* todo something */
                    }}
                  >
                    Preview
                  </button>
                </>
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
  onToggleSelect: PropTypes.func.isRequired,
  activeBtn: PropTypes.string.isRequired,
  fetchItems: PropTypes.func.isRequired,
  hasMore: PropTypes.bool.isRequired,
  type: PropTypes.string.isRequired,
};

export default MediaTemplate;
