import React from 'react';
import { observer } from 'mobx-react';

import PropTypes from '../../../lib/PropTypes';


const Category = observer((props) => {
  const { item, onClick, activeItem } = props;
  return (
    <div style={{ width: '100%' }} className={`small-text category ${item._id === activeItem ? 'active-category' : ''}`} onClick={() => onClick(item)}>
      {/* todo update it please use name */}
      {item.name}
    </div>
  );
});

Category.propTypes = {
  item: PropTypes.shape({
    name: PropTypes.string.isRequired,
  }).isRequired,
};

export default Category;
