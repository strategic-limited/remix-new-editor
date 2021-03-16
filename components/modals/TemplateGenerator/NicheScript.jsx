import React from 'react';
import SVGInline from 'react-svg-inline';
import { observer } from 'mobx-react';
import classnames from 'classnames';

import useModalStore from '../../hooks/useModalStore';

import PropTypes from '../../../lib/PropTypes';
import icon from '../../../public/static/svgImages/template-generator/niche-script.svg';
import { NICHE_SCRIPTS_PREVIEW_MODAL } from '../../../lib/constants/modals';
import useMultiselectTemplateStore from '../../hooks/useMultiselectTemplateStore';

const NicheScript = observer((props) => {
  const { item, onClick } = props;
  const { openModal } = useModalStore();

  const {
    selectedNiche,
  } = useMultiselectTemplateStore();

  const openPreview = (e) => {
    e.stopPropagation();
    openModal(NICHE_SCRIPTS_PREVIEW_MODAL, { item: JSON.parse(item.project.data) });
  };

  const selectedItem = React.useMemo(() => selectedNiche === item._id, [selectedNiche]);

  // todo add active
  return (
    <button
      className={classnames('niche-script', { 'library__item-selected': selectedItem })}
      onClick={() => onClick(item._id)}
    >
      <div className="niche-script__title">
        <SVGInline svg={icon} cleanup={['arrow']} className="niche-script__title-icon" />
        <span>{item.title}</span>
      </div>
      <button className="niche-script__button" onClick={openPreview}>Preview</button>
    </button>
  );
});

NicheScript.propTypes = {
  item: PropTypes.shape({
    title: PropTypes.string.isRequired,
    _id: PropTypes.string.isRequired,
    project: PropTypes.shape({
      data: PropTypes.shape({}).isRequired,
    }).isRequired,
  }).isRequired,
  onClick: PropTypes.func.isRequired,
  activeItem: PropTypes.shape({
    name: PropTypes.string.isRequired,
    _id: PropTypes.string.isRequired,
  }),
};

export default NicheScript;
