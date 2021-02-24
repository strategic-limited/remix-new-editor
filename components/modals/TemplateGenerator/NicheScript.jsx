import React from 'react';
import classnames from 'classnames';
import SVGInline from 'react-svg-inline';

import PropTypes from '../../../lib/PropTypes';
import icon from '../../../public/static/svgImages/template-generator/niche-script.svg';


const NicheScript = React.memo((props) => {
  const { item, onClick, activeItem } = props;
  // todo add active
  return (
    <div className="niche-script" onClick={onClick}>
      <SVGInline svg={icon} cleanup={['arrow']} className="niche-script-icon"/>
      <span>{item.title}</span>
      <button> Preview</button>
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
