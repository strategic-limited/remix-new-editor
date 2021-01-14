import React from 'react';
import { observer } from 'mobx-react';

import PropTypes from '../../../lib/PropTypes';

import { DEFAULT_THUMBNAIL } from '../../../lib/constants/project';


const ProjectPreview = observer((props) => {
  const { item } = props;

  const onClickRemix = () => {
    document.location.href = `edit?remix=${item.project._id}`;
  };

  return (
    <div
      style={{ backgroundImage: `url(${item.thumbnail || DEFAULT_THUMBNAIL})` }}
      className="library__item"
    >
      <div className="library__item-buttons">
        <button className="library__item-button">Preview</button>
        <button className="library__item-button">Customize</button>
        <button
          className="library__item-button"
          onClick={onClickRemix}
        >
          Remix / Copy
        </button>
      </div>
    </div>
  );
});

ProjectPreview.propTypes = {
  item: PropTypes.shape({
    thumbnail: PropTypes.string,
  }).isRequired,
};

export default ProjectPreview;
