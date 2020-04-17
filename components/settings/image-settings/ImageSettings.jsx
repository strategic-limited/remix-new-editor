import React from 'react';
import { observer } from 'mobx-react';

import PropTypes from '../../../lib/PropTypes';
import { BASIC } from '../../../lib/constants/settings/image';
import Basic from './tabs/Basic';

const TabMap = {
  [BASIC]: Basic,
};

const ImageSettings = observer(({ tab = BASIC, element, update, fields }) => {
  const Tab = TabMap[tab];

  return (
    <div className="vrtext-presets-form">
      {element && element.popcornOptions && (
        <Tab values={element.popcornOptions} onChange={(field) => update(field)} fields={fields} />
      )}
    </div>
  );
});

ImageSettings.propTypes = {
  element: PropTypes.shape({
    id: PropTypes.string,
    name: PropTypes.string,
    track: PropTypes.string,
    popcornOptions: PropTypes.shape({
      url: PropTypes.string,
    }),
  }),
  tab: PropTypes.string,
  update: PropTypes.func.isRequired,
};

export default ImageSettings;
