import React from 'react';
import { observer } from 'mobx-react';

import PropTypes from '../../../lib/PropTypes';
import { BASIC } from '../../../lib/constants/popcorn';
import Basic from './tabs/Basic';

const TabMap = {
  [BASIC]: Basic,
};

const CombinedSettings = observer((props) => {
  const { tab = BASIC, element, update, fields } = props;
  const Tab = TabMap[tab];

  return (
    <div className="combined-settings">
      {element && element.popcornOptions && (
        <Tab
          values={element.popcornOptions}
          element={element}
          onChange={(field) => update(field)}
          fields={fields}
        />
      )}
    </div>
  );
});

CombinedSettings.propTypes = {
  tab: PropTypes.string,
  update: PropTypes.func.isRequired,
};

export default CombinedSettings;
