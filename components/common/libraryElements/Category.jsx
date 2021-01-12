import React from 'react';
import { observer } from 'mobx-react';

import PropTypes from '../../../lib/PropTypes';


const Category = observer((props) => {
  const { item } = props;
  return (
    <div
      className="library__item"
    >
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
