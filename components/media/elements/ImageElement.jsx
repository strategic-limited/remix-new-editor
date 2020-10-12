import React from 'react';
import classnames from 'classnames';

import PropTypes from '../../../lib/PropTypes';

const ImageElement = ({ handleSelect, item, className }) => {
  return (
    <div
      key={item._id || item.url}
      className="library__item"
    >
      <img src={item.preview || item.url} alt={item.title} />
    </div>
  );
};

ImageElement.propTypes = {
  item: PropTypes.shape({
    data: PropTypes.string,
    preview: PropTypes.string,
    url: PropTypes.string,
  }),
  handleSelect: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default ImageElement;
