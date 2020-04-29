import React from 'react';
import { observer } from 'mobx-react';

import PropTypes from '../../../lib/PropTypes';
import { BASIC } from '../../../lib/constants/popcorn';
import Basic from './tabs/Basic';

const TabMap = {
  [BASIC]: Basic,
};

const VrImageSettings = observer((props) => {
  const { tab = BASIC, element, fields, update } = props;
  const Tab = TabMap[tab];

  return (
    <div className="vr-image-settings">
      {element && element.popcornOptions && (
        <Tab
          values={element.popcornOptions}
          onChange={(field) => update(field)}
          fields={fields}
        />
      )}
    </div>
  );
});

VrImageSettings.propTypes = {
  element: PropTypes.shape({
    id: PropTypes.string,
    name: PropTypes.string,
    track: PropTypes.string,
    popcornOptions: PropTypes.shape({
      url: PropTypes.string.isRequired,
    }).isRequired,
  }),
  tab: PropTypes.string,
  update: PropTypes.func.isRequired,
};

export default VrImageSettings;
