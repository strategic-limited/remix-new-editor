import React, { useEffect, useMemo } from 'react';
import SVGInline from 'react-svg-inline';
import { observer } from 'mobx-react';

import PropTypes from '../../lib/PropTypes';

import FieldBuilder from '../form/FieldBuilder';

import personalizerIcon from '../../public/static/svgImages/personalizer.svg';
import { POPCORN_ELEMENT_TYPES } from '../../lib/constants/popcorn';

// To-Do add icon
const PersonalizerActivation = observer(({ kind, marginLeft, retarget }) => {
  const [showedForm, setShowedForm] = React.useState(true);

  const personalizerLabel = useMemo(() => {
    if (kind === POPCORN_ELEMENT_TYPES.LIST_BUILDER) { return 'List Builder'; }
    if (kind === POPCORN_ELEMENT_TYPES.ADVANCED_OPTIN) { return 'Advanced Opt-In'; }
    return 'Personalizer';
  }, [kind]);

  const toggleDeactivate = (activateState) => {
    if (activateState) {
      retarget.start();
    } else if (retarget && retarget.end) {
      retarget.end();
    }
    retarget.showed = activateState;
    setShowedForm(!activateState);
  };
  useEffect(() => {
    setShowedForm(retarget.showed);
  },
  [retarget.showed]);

  return (
    <div
      className="personalizer-activation"
      style={marginLeft && { marginLeft }}
    >
      <SVGInline
        svg={personalizerIcon}
        cleanup={['personalizer']}
        className="personalizer-icon"
      />
      <FieldBuilder
        type="checkbox"
        label={personalizerLabel}
        value={showedForm}
        onChange={({ personalizer }) => toggleDeactivate(personalizer)}
        name="personalizer"
        floatClassName="personalizer-field"
      />
    </div>
  );
});

PersonalizerActivation.propTypes = {
  marginLeft: PropTypes.string,
};

export default PersonalizerActivation;
