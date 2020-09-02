import React, { useEffect, useMemo } from 'react';
import SVGInline from 'react-svg-inline';
import { observer } from 'mobx-react';

import PropTypes from '../../lib/PropTypes';

import FieldBuilder from '../form/FieldBuilder';

import personalizerIcon from '../../public/static/svgImages/personalizer.svg';
import { DEACTIVATE_LB } from '../../lib/constants/text-info';

const PersonalizerActivation = observer(({ marginLeft, retarget, togglePersonalizer }) => {
  const [showedForm, setShowedForm] = React.useState(true);
  const personalizerLabel = useMemo(() => {
    if (DEACTIVATE_LB[retarget.kind]) { return DEACTIVATE_LB[retarget.kind]; }
    return '';
  }, [retarget.kind]);

  const toggleDeactivate = (activateState) => {
    if (activateState !== retarget.showed) {
      togglePersonalizer(activateState);
      setShowedForm(activateState);
    }
  };

  useEffect(() => {
    setShowedForm(retarget.showed);
  },
  [retarget.showed]);

  return retarget.kind ? (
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
  ) : null;
});

PersonalizerActivation.propTypes = {
  marginLeft: PropTypes.string,
};

export default PersonalizerActivation;
