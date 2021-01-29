import React, { Fragment } from 'react';
import Link from 'next/link';
import SVGInline from 'react-svg-inline';
import PropTypes from '../../../lib/PropTypes';
import useUserStore from '../../hooks/useUserStore';

const CreateProjectModal = ({ options }) => {
  const { items } = options;
  const { hasPermissions } = useUserStore();

  return (
    <Fragment>
      <span className={`create-project-modal__title${!hasPermissions ? '-white' : ''}`}>Create a New project</span>
      <div className="create-project-modal__box">
        {items && items.map((item) => (
          <div
            key={`item-${item.title}`}
            className={`create-project-modal__item${!hasPermissions ? '-white' : ''}`}
          >
            <SVGInline
              className="create-project-modal__icon"
              svg={item.icon}
              component="div"
            />
            <span>Start from scratch</span>
            <div className="create-project-modal__url">
              <Link href={item.url}>{item.title}</Link>
            </div>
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

export default CreateProjectModal;
