import React, { useState } from 'react';
import SearchIcon from '@material-ui/icons/Search';
import classnames from 'classnames';
import { Waypoint } from 'react-waypoint';
import PropTypes from '../../../../lib/PropTypes';

const OverlaysStep = ({ items }) => {
  const [hasMore, setHasMore] = useState(false);
  setHasMore(true);

  return (
    <>
      <div className="overlay-steps__header">
        <h4 className="overlay-steps__header-title">Choose your overlay</h4>
        <div className="library__search-box">
          <input
            className="library__search white-text-input"
            type="text"
            value="Search test query"
            ref={() => {}}
            onChange={e => console.log(e.target.value)}
            onKeyDown={() => {}}
            placeholder="search ..."
          />
          <div className="library__search-icon-box">
            <SearchIcon />
          </div>
        </div>
      </div>
      <div className="overlay-steps__content">
        {items.length ? items.map(item => (
          // eslint-disable-next-line max-len
          // eslint-disable-next-line jsx-a11y/click-events-have-key-events,jsx-a11y/no-static-element-interactions
          <div
            key={item._id || item.url}
            className={classnames('library__item', { 'library__item-selected': item.selected })}
            onClick={e => console.log(e, item)}
          >
            <video src={item.preview || item.url}><track /></video>
            <div className="library__item-actions">
              Action
            </div>
          </div>
        )) : null }
        { hasMore && <Waypoint bottomOffset="3%" onEnter={() => {}} /> }
      </div>
    </>
  );
};

OverlaysStep.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      url: PropTypes.string,
    }),
  ),
};

export default OverlaysStep;
