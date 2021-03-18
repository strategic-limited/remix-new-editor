import React, { useMemo } from 'react';
import { observer } from 'mobx-react';
import moment from 'moment';
import SVGInline from 'react-svg-inline';

import PropTypes from '../../../lib/PropTypes';
import useModalStore from '../../hooks/useModalStore';

import { DEFAULT_THUMBNAIL } from '../../../lib/constants/project';
import { TEMPLATE_PREVIEW_MODAL, PROJECT_SETTINGS_MODAL } from '../../../lib/constants/modals';

import editProjectIcon from '../../../public/static/svgImages/common/edit-project-icon.svg';

const TemplatesPreview = observer((props) => {
  const { item, updateItem, updateList } = props;

  const date = useMemo(() => (
    moment(item.createdAt).format('MM-DD-YYYY')
  ), [item.updatedAt]);

  const { openModal } = useModalStore();

  return (
    <div className="projects-library__item library__item">
      <div className="library__item-image" style={{ backgroundImage: `url(${item.thumbnail || DEFAULT_THUMBNAIL})` }} />
      <div className="projects-item-buttons">
        <SVGInline
          className="projects-item-buttons__edit-icon"
          svg={editProjectIcon}
          onClick={() => openModal(PROJECT_SETTINGS_MODAL, { item, updateItem, updateList })}
        />
        <button
          className="projects-item-preview"
          onClick={() => openModal(TEMPLATE_PREVIEW_MODAL, { item })}
        >
          Preview
        </button>
        <button className="projects-item-edit">Edit</button>
      </div>
      <div className="library__item-information">
        <span>{item.title}</span>
        <span>{date}</span>
      </div>
    </div>
  );
});

TemplatesPreview.propTypes = {
  updateItem: PropTypes.func,
  updateList: PropTypes.func,
  item: PropTypes.shape({
    thumbnail: PropTypes.string,
  }).isRequired,
};

export default TemplatesPreview;
