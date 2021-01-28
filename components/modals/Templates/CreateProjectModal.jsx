import React, { Fragment } from 'react';
import SVGInline from 'react-svg-inline';
import PropTypes from '../../../lib/PropTypes';

const CreateProjectModal = ({ options }) => {
  const { items } = options;

  return (
    <Fragment>
      <span className="create-project-modal__title">Create a New project</span>
      <div className="create-project-modal__box">
        { items.map((item) => (
          <div className="create-project-modal__item">
            <SVGInline
              className="logo flex"
              classSuffix=""
              svg={item.icon}
              cleanup={['title']}
            />
            <span>Start from scratch</span>
            <a href={item.url}>{item.title}</a>
          </div>
        ))}
      </div>
    </Fragment>
  );
};

CreateProjectModal.propTypes = {
  options: PropTypes.shape({
    items: PropTypes.array[{
      title: PropTypes.string.isRequired,
      svgIcon: PropTypes.string.isRequired,
      url: PropTypes.string.isRequired,
    }],
  }),
};

CreateProjectModal.defaultProps = {
  options: {
    mute: false,
  },
};

export default CreateProjectModal;
