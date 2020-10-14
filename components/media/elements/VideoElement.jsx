import React from 'react';
import classnames from 'classnames';

import PropTypes from '../../../lib/PropTypes';

const VideoElement = ({ handleSelect, item, className, renderedActions }) => {
  const url = item.data || item.preview || item.url;

  return (
    <div
      key={item._id || item.url}
      className="library__item"
    >
      <video src={item.preview || item.url}><track /></video>
      <div className="library__item-actions">
        {renderedActions}
      </div>
    </div>
  );
};

VideoElement.propTypes = {
  item: PropTypes.shape({
    data: PropTypes.string,
    preview: PropTypes.string,
    url: PropTypes.string,
  }),
  handleSelect: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default VideoElement;
