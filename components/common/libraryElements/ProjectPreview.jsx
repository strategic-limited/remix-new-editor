import React from 'react';
import { observer } from 'mobx-react';

import PropTypes from '../../../lib/PropTypes';

import { DEFAULT_THUMBNAIL } from '../../../lib/constants/project';


const ProjectPreview = observer((props) => {
  const { item } = props;

  return (
    <div
      style={{ backgroundImage: `url(${item.thumbnail || DEFAULT_THUMBNAIL})` }}
      className="library__item"
    >
      <div className="library__item-buttons">
        <button className="library__item-button">Preview</button>
        <button className="library__item-button">Edit</button>
        <a
          className="library__item-button"
          href={`edit?remix=${item.project._id}`}
        >
          Remix / Copy
        </a>
      </div>
    </div>
  );
});

ProjectPreview.propTypes = {
  item: PropTypes.shape({
    thumbnail: PropTypes.string,
    project: PropTypes.shape({
      _id: PropTypes.string,
    }),
  }).isRequired,
};

export default ProjectPreview;
