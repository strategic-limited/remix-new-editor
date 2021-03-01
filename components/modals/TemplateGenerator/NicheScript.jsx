import React from 'react';
import SVGInline from 'react-svg-inline';

import useModalStore from '../../hooks/useModalStore';

import PropTypes from '../../../lib/PropTypes';
import icon from '../../../public/static/svgImages/template-generator/niche-script.svg';
// import { PREVIEW_MEDIA_MODAL } from '../../../lib/constants/modals';

const NicheScript = React.memo((props) => {
  const { item, onClick, activeItem } = props;
  const { openModal } = useModalStore();

  const openPreview = () => {
   // OpenModal
  };

  // todo add active
  return (
    <div className="niche-script" onClick={onClick}>
      <div className="niche-script__title">
        <SVGInline svg={icon} cleanup={['arrow']} className="niche-script__title-icon" />
        <span>{item.title}</span>
      </div>
      <button className="niche-script__button" onClick={openPreview}>Preview</button>
    </div>
  );
});

NicheScript.propTypes = {
  item: PropTypes.shape({
    title: PropTypes.string.isRequired,
    _id: PropTypes.string.isRequired,
  }).isRequired,
  onClick: PropTypes.func.isRequired,
  activeItem: PropTypes.shape({
    name: PropTypes.string.isRequired,
    _id: PropTypes.string.isRequired,
  }),
};

export default NicheScript;
