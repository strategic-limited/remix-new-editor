import * as React from 'react';
import { observer } from 'mobx-react';

import PropTypes from '../../../lib/PropTypes';
import { BASIC, SOCIAL_TYPES } from '../../../lib/constants/popcorn';
import Basic from '../default-tabs/Basic';
import { FB_PLUGINS } from '../../../lib/constants/settings/social';

const TabMap = {
  [BASIC]: Basic,
};

const Social = observer(({ tab = BASIC, element, update, fields }) => {
  const Tab = TabMap[tab];
  const handleChange = (field) => {
    if (Object.values(SOCIAL_TYPES).some(t => t === field.type)) {
      update(field);
      update(...[FB_PLUGINS[field.type]]);
    } else {
      update(field);
    }
  };
  return (
    <div className="json-animation-form">
      <Tab options={element.popcornOptions} onChange={handleChange} fields={fields} />
    </div>
  );
});

Social.propTypes = {
  element: PropTypes.shape({
    id: PropTypes.string,
    popcornOptions: PropTypes.shape({
      url: PropTypes.string,
    }),
  }),
  tab: PropTypes.string.isRequired,
  update: PropTypes.func.isRequired,
  fields: PropTypes.shape({}),
};

export default Social;
